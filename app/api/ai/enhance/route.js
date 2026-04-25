export const runtime = "nodejs";
export const maxDuration = 90;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function normalizeOutput(output) {
  if (!output) return null;
  if (Array.isArray(output)) return output[0];
  if (typeof output === "string") return output;
  if (typeof output === "object" && typeof output.url === "function") return output.url();
  if (typeof output === "object" && output.url) return output.url;
  return output;
}

function buildEndpoint() {
  const model = process.env.REPLICATE_MODEL;
  const version = process.env.REPLICATE_MODEL_VERSION;

  if (model && model.includes("/")) {
    const [owner, name] = model.split("/");
    return {
      url: `https://api.replicate.com/v1/models/${owner}/${name}/predictions`,
      bodyBase: {}
    };
  }

  if (version) {
    return {
      url: "https://api.replicate.com/v1/predictions",
      bodyBase: { version }
    };
  }

  return null;
}

function parseExtraInput() {
  try {
    return process.env.REPLICATE_EXTRA_INPUT_JSON ? JSON.parse(process.env.REPLICATE_EXTRA_INPUT_JSON) : {};
  } catch {
    return {};
  }
}

function buildImagePrompt({ preset, imageType, preserveFace, faceLockLevel, proPolish }) {
  const parts = [];
  if (preset === "ultra_preserve") parts.push("high quality image enhancement with strict face preservation");
  if (preset === "max_quality") parts.push("maximum sharp upscale and detail enhancement");
  if (preset === "portrait_clean") parts.push("clean portrait enhancement with natural skin");
  if (preset === "iphone_vivid") parts.push("vivid clean smartphone style image enhancement");
  if (preset === "old_photo") parts.push("restore old low quality photo with denoise and detail recovery");

  if (imageType === "portrait") parts.push("portrait photo");
  if (imageType === "product") parts.push("product photo");
  if (imageType === "old") parts.push("old damaged photo");
  if (imageType === "night") parts.push("night low light photo");
  if (imageType === "general") parts.push("general image");

  if (preserveFace) parts.push("keep identity and facial features unchanged");
  if (faceLockLevel === "strict") parts.push("very strict identity preservation, no face shape change");
  if (proPolish) parts.push("final professional polish, clean details, natural colors");
  return parts.join(", ");
}

function buildInput({ image, scale, preserveFace, preset, imageType, faceLockLevel, proPolish }) {
  const safeScale = Number(scale) === 2 ? 2 : Number(scale) >= 6 ? 4 : 4;
  const imageKey = process.env.REPLICATE_INPUT_IMAGE_KEY || "image";
  const scaleKey = process.env.REPLICATE_INPUT_SCALE_KEY || "scale";
  const faceKey = process.env.REPLICATE_INPUT_FACE_KEY || "face_enhance";
  const promptKey = process.env.REPLICATE_INPUT_PROMPT_KEY || "";

  const input = {
    [imageKey]: image,
    [scaleKey]: safeScale,
    [faceKey]: !preserveFace,
    ...parseExtraInput()
  };

  if (promptKey) {
    input[promptKey] = buildImagePrompt({ preset, imageType, preserveFace, faceLockLevel, proPolish });
  }

  if (preset === "old_photo" && !preserveFace) input[faceKey] = true;
  if (preset === "portrait_clean") input[faceKey] = false;
  if (preset === "ultra_preserve") input[faceKey] = false;

  return input;
}

async function safeJson(response) {
  try {
    return await response.json();
  } catch {
    return {};
  }
}

export async function POST(request) {
  const token = process.env.REPLICATE_API_TOKEN;
  const endpoint = buildEndpoint();

  if (!token || !endpoint) {
    return Response.json(
      {
        ok: false,
        code: "AI_NOT_CONFIGURED",
        message:
          "AI غير متفعل. ضع REPLICATE_API_TOKEN مع REPLICATE_MODEL أو REPLICATE_MODEL_VERSION داخل .env.local ثم أعد تشغيل المشروع."
      },
      { status: 400 }
    );
  }

  try {
    const body = await request.json();
    const {
      image,
      scale = 4,
      preserveFace = true,
      preset = "ultra_preserve",
      imageType = "portrait",
      faceLockLevel = "strict",
      proPolish = true
    } = body || {};

    if (!image || typeof image !== "string" || !image.startsWith("data:image/")) {
      return Response.json({ ok: false, message: "لم يتم إرسال صورة صالحة." }, { status: 400 });
    }

    const createResponse = await fetch(endpoint.url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Prefer: "wait=60"
      },
      body: JSON.stringify({
        ...endpoint.bodyBase,
        input: buildInput({ image, scale, preserveFace, preset, imageType, faceLockLevel, proPolish })
      })
    });

    const created = await safeJson(createResponse);

    if (!createResponse.ok) {
      return Response.json(
        {
          ok: false,
          code: "REPLICATE_CREATE_FAILED",
          message: created?.detail || created?.error || "فشل بدء عملية AI. راجع اسم الموديل ومفاتيح Replicate.",
          raw: created
        },
        { status: createResponse.status }
      );
    }

    if (created.status === "succeeded" && created.output) {
      return Response.json({ ok: true, output: normalizeOutput(created.output), predictionId: created.id });
    }

    let prediction = created;
    const getUrl = created?.urls?.get;

    if (!getUrl) {
      const output = normalizeOutput(created.output);
      if (!output) return Response.json({ ok: false, message: "لم يرجع الموديل رابط نتيجة." }, { status: 500 });
      return Response.json({ ok: true, output, prediction: created });
    }

    for (let attempt = 0; attempt < 45; attempt += 1) {
      await sleep(1400);
      const pollResponse = await fetch(getUrl, { headers: { Authorization: `Bearer ${token}` } });
      prediction = await safeJson(pollResponse);
      if (["succeeded", "failed", "canceled"].includes(prediction.status)) break;
    }

    if (prediction.status !== "succeeded") {
      return Response.json(
        {
          ok: false,
          code: "REPLICATE_TIMEOUT_OR_FAILED",
          message: prediction.error || "انتهى وقت انتظار AI أو فشلت العملية. جرّب صورة أصغر أو موديل أسرع.",
          prediction
        },
        { status: 500 }
      );
    }

    const output = normalizeOutput(prediction.output);
    if (!output) {
      return Response.json({ ok: false, message: "AI اكتمل لكنه لم يرجع صورة قابلة للتحميل." }, { status: 500 });
    }

    return Response.json({ ok: true, output, predictionId: prediction.id });
  } catch (error) {
    return Response.json(
      { ok: false, code: "UNEXPECTED_AI_ERROR", message: error.message || "حدث خطأ غير متوقع في AI API." },
      { status: 500 }
    );
  }
}
