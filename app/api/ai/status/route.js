export const runtime = "nodejs";

export async function GET() {
  const model = process.env.REPLICATE_MODEL || "";
  const version = process.env.REPLICATE_MODEL_VERSION || "";
  const token = process.env.REPLICATE_API_TOKEN || "";

  return Response.json({
    ok: true,
    configured: Boolean(token && (model || version)),
    model: model || null,
    versionConfigured: Boolean(version),
    inputKeys: {
      image: process.env.REPLICATE_INPUT_IMAGE_KEY || "image",
      scale: process.env.REPLICATE_INPUT_SCALE_KEY || "scale",
      face: process.env.REPLICATE_INPUT_FACE_KEY || "face_enhance"
    },
    noImageHistory: true
  });
}
