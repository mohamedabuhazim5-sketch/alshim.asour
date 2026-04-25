"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const AI_PRESETS = [
  {
    id: "ultra_preserve",
    name: "Ultra Preserve Face",
    tag: "الأفضل للوجوه",
    desc: "يركز على الحفاظ على ملامح الشخص مع رفع الجودة بشكل قوي وآمن."
  },
  {
    id: "max_quality",
    name: "Max Quality 4K",
    tag: "أقوى تفاصيل",
    desc: "للصور العامة والمنتجات عندما تريد أقصى وضوح وتفاصيل أنظف."
  },
  {
    id: "portrait_clean",
    name: "Portrait Clean",
    tag: "بورتريه ناعم",
    desc: "يعالج ضغط الصورة ويعطي نتيجة بورتريه ناعمة مع توازن جيد للبشرة والتفاصيل."
  },
  {
    id: "iphone_vivid",
    name: "iPhone Vivid Look",
    tag: "ألوان موبايل",
    desc: "يزود الحيوية والإضاءة النظيفة ليقرب الإحساس من صور iPhone الحديثة."
  },
  {
    id: "old_photo",
    name: "Old Photo Rescue",
    tag: "إنقاذ الصور",
    desc: "للصور القديمة أو صور واتساب واللقطات الضعيفة جدًا مع إزالة نويز واسترجاع أفضل ممكن."
  }
];

const IMAGE_TYPES = [
  { id: "portrait", name: "شخص / سيلفي", desc: "أفضل للوجوه والصور الشخصية" },
  { id: "product", name: "منتج", desc: "لتفاصيل أقوى وخلفية أنظف" },
  { id: "old", name: "صورة قديمة", desc: "استرجاع وتنظيف أكثر" },
  { id: "night", name: "ليلية", desc: "تفتيح وتنظيف النويز" },
  { id: "general", name: "عام", desc: "الإعداد المتوازن" }
];

const QUALITY_OPTIONS = [
  { id: 2, label: "2X", hint: "أسرع للصور الكبيرة" },
  { id: 4, label: "4X / 4K", hint: "أفضل اختيار لمعظم الصور" },
  { id: 6, label: "Ultra", hint: "أقصى معالجة محلية" },
  { id: 8, label: "Ultra Max", hint: "أعلى مستوى، قد يكون أبطأ" }
];

const FACE_LOCK_LEVELS = [
  { id: "strict", label: "صارم جدًا", desc: "أقل تغيير ممكن في ملامح الوجه" },
  { id: "balanced", label: "متوازن", desc: "حفظ الملامح مع تفاصيل أعلى" },
  { id: "creative", label: "تفاصيل أكثر", desc: "حدة أوضح لكن قد يغير تفاصيل بسيطة" }
];

const MAX_FILE_SIZE = 14 * 1024 * 1024;

function buildQualityCoach(file, size) {
  const width = size.width || 0;
  const height = size.height || 0;
  const longEdge = Math.max(width, height);
  const megapixels = width && height ? (width * height) / 1000000 : 0;
  const name = (file?.name || "").toLowerCase();
  const notes = [];
  let suggestedType = "portrait";
  let suggestedPreset = "ultra_preserve";
  let suggestedScale = 4;
  let score = 82;

  if (longEdge < 900) {
    score -= 20;
    suggestedScale = 8;
    notes.push("الصورة صغيرة؛ Ultra Max أو AI الحقيقي سيعطي فرق أوضح.");
  } else if (longEdge < 1600) {
    score -= 10;
    suggestedScale = 6;
    notes.push("الصورة متوسطة؛ Ultra مناسب لو تريد تفاصيل أكثر.");
  } else if (longEdge > 3200) {
    suggestedScale = 2;
    notes.push("الصورة كبيرة بالفعل؛ 2X غالبًا كفاية ويقلل الضغط على المتصفح.");
  } else {
    notes.push("مقاس الصورة مناسب جدًا لـ 4X / 4K.");
  }

  if (file?.size > 8 * 1024 * 1024) {
    score -= 6;
    notes.push("حجم الملف كبير؛ لو المعالجة بطيئة استخدم 2X أو 4X بدل Ultra Max.");
  }

  if (name.includes("product") || name.includes("item") || name.includes("perfume")) {
    suggestedType = "product";
    suggestedPreset = "max_quality";
    notes.push("يبدو أنها صورة منتج؛ Max Quality مناسب للتفاصيل الحادة.");
  }

  if (name.includes("old") || name.includes("scan") || name.includes("whatsapp")) {
    suggestedType = "old";
    suggestedPreset = "old_photo";
    notes.push("قد تكون صورة قديمة أو مضغوطة؛ Old Photo Rescue مناسب.");
  }

  if (megapixels > 0 && megapixels < 0.7) score -= 14;
  if (megapixels > 4) score += 6;

  return {
    score: Math.max(30, Math.min(98, Math.round(score))),
    suggestedType,
    suggestedPreset,
    suggestedScale,
    notes
  };
}

function formatBytes(bytes = 0) {
  if (bytes >= 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
  if (bytes >= 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${bytes} B`;
}

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function loadImageSize(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve({ width: img.naturalWidth || img.width, height: img.naturalHeight || img.height });
    img.onerror = () => resolve({ width: 0, height: 0 });
    img.src = url;
  });
}

function loadImageElement(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function clamp(value, min = 0, max = 255) {
  return Math.max(min, Math.min(max, value));
}

function getTargetSize(width, height, scaleLevel = 4) {
  const longEdge = Math.max(width, height);
  const requested = longEdge * Number(scaleLevel || 4);
  const floorEdge = scaleLevel >= 8 ? 5200 : scaleLevel >= 6 ? 4600 : scaleLevel >= 4 ? 3840 : 2200;
  const cap = scaleLevel >= 8 ? 6800 : scaleLevel >= 6 ? 6200 : 5600;
  const targetLongEdge = Math.min(Math.max(requested, floorEdge), cap);
  const ratio = targetLongEdge / longEdge;
  return {
    width: Math.max(1, Math.round(width * ratio)),
    height: Math.max(1, Math.round(height * ratio))
  };
}

function createBlurredImageData(canvas, blurPx = 1) {
  const clone = document.createElement("canvas");
  clone.width = canvas.width;
  clone.height = canvas.height;
  const ctx = clone.getContext("2d", { willReadFrequently: true });
  ctx.filter = `blur(${blurPx}px)`;
  ctx.drawImage(canvas, 0, 0);
  ctx.filter = "none";
  return ctx.getImageData(0, 0, clone.width, clone.height);
}

function buildLocalConfig({ presetId, imageType, preserveFace, proPolish, faceLockLevel }) {
  const config = {
    brightness: 4,
    contrast: 9,
    saturation: 8,
    warmth: 2,
    denoise: 6,
    sharpen: 22,
    clarity: 18,
    shadowLift: 6,
    highlightCut: -3,
    blurRadius: 1.1,
    secondPass: false
  };

  if (presetId === "ultra_preserve") {
    Object.assign(config, {
      brightness: 5,
      contrast: 8,
      saturation: 7,
      denoise: 7,
      sharpen: 18,
      clarity: 14,
      shadowLift: 8,
      secondPass: true
    });
  }

  if (presetId === "max_quality") {
    Object.assign(config, {
      contrast: 15,
      saturation: 10,
      sharpen: 30,
      clarity: 24,
      denoise: 4,
      secondPass: true
    });
  }

  if (presetId === "portrait_clean") {
    Object.assign(config, {
      brightness: 8,
      contrast: 6,
      saturation: 6,
      warmth: 5,
      denoise: 9,
      sharpen: 16,
      clarity: 12,
      shadowLift: 10
    });
  }

  if (presetId === "iphone_vivid") {
    Object.assign(config, {
      brightness: 6,
      contrast: 17,
      saturation: 22,
      warmth: 5,
      sharpen: 26,
      clarity: 20,
      denoise: 4,
      secondPass: true
    });
  }

  if (presetId === "old_photo") {
    Object.assign(config, {
      brightness: 9,
      contrast: 7,
      saturation: 10,
      warmth: 9,
      denoise: 12,
      sharpen: 16,
      clarity: 10,
      shadowLift: 14,
      highlightCut: -7,
      blurRadius: 1.25
    });
  }

  if (imageType === "portrait") {
    config.denoise += 1;
    config.sharpen -= 2;
    config.clarity -= 2;
    config.shadowLift += 2;
  }

  if (imageType === "product") {
    config.contrast += 3;
    config.sharpen += 4;
    config.clarity += 5;
    config.denoise = Math.max(3, config.denoise - 2);
  }

  if (imageType === "old") {
    config.brightness += 4;
    config.warmth += 4;
    config.denoise += 4;
    config.shadowLift += 6;
    config.highlightCut -= 3;
  }

  if (imageType === "night") {
    config.brightness += 8;
    config.shadowLift += 10;
    config.denoise += 4;
    config.highlightCut -= 5;
  }

  if (proPolish) {
    config.contrast += 2;
    config.clarity += 5;
    config.sharpen += 4;
    config.secondPass = true;
  }

  if (preserveFace) {
    config.sharpen = Math.min(config.sharpen, faceLockLevel === "strict" ? 18 : 24);
    config.clarity = Math.min(config.clarity, faceLockLevel === "strict" ? 14 : 18);
    config.denoise = Math.min(config.denoise, faceLockLevel === "strict" ? 9 : 11);
    config.blurRadius = Math.min(config.blurRadius, faceLockLevel === "strict" ? 1 : 1.08);
  }

  if (faceLockLevel === "creative") {
    config.sharpen += 5;
    config.clarity += 5;
  }

  return config;
}

function progressiveUpscale(image, targetWidth, targetHeight, progressCallback) {
  const startCanvas = document.createElement("canvas");
  startCanvas.width = image.naturalWidth || image.width;
  startCanvas.height = image.naturalHeight || image.height;
  const startCtx = startCanvas.getContext("2d", { willReadFrequently: true });
  startCtx.imageSmoothingEnabled = true;
  startCtx.imageSmoothingQuality = "high";
  startCtx.drawImage(image, 0, 0);

  let current = startCanvas;
  let stage = 0;

  while (current.width < targetWidth || current.height < targetHeight) {
    const next = document.createElement("canvas");
    const nextWidth = Math.min(targetWidth, Math.round(current.width * 1.65));
    const nextHeight = Math.min(targetHeight, Math.round(current.height * 1.65));
    next.width = nextWidth;
    next.height = nextHeight;
    const nextCtx = next.getContext("2d", { willReadFrequently: true });
    nextCtx.imageSmoothingEnabled = true;
    nextCtx.imageSmoothingQuality = "high";
    nextCtx.drawImage(current, 0, 0, nextWidth, nextHeight);
    current = next;
    stage += 1;
    progressCallback?.(Math.min(32, 10 + stage * 7));
    if (stage > 10) break;
  }

  if (current.width !== targetWidth || current.height !== targetHeight) {
    const finalCanvas = document.createElement("canvas");
    finalCanvas.width = targetWidth;
    finalCanvas.height = targetHeight;
    const finalCtx = finalCanvas.getContext("2d", { willReadFrequently: true });
    finalCtx.imageSmoothingEnabled = true;
    finalCtx.imageSmoothingQuality = "high";
    finalCtx.drawImage(current, 0, 0, targetWidth, targetHeight);
    current = finalCanvas;
  }

  return current;
}

function applyToneMap(canvas, config, preserveFace) {
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;

  const contrast = 1 + config.contrast / 100;
  const saturation = 1 + config.saturation / 100;

  for (let i = 0; i < data.length; i += 4) {
    let r = data[i];
    let g = data[i + 1];
    let b = data[i + 2];
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    const shadowMask = Math.max(0, 1 - lum / 150);
    const highlightMask = Math.max(0, (lum - 165) / 90);

    r += config.brightness + config.shadowLift * shadowMask + config.highlightCut * highlightMask + config.warmth * 0.8;
    g += config.brightness + config.shadowLift * shadowMask + config.highlightCut * highlightMask + config.warmth * 0.2;
    b += config.brightness + config.shadowLift * shadowMask + config.highlightCut * highlightMask - config.warmth * 0.55;

    r = (r - 128) * contrast + 128;
    g = (g - 128) * contrast + 128;
    b = (b - 128) * contrast + 128;

    r = lum + (r - lum) * saturation;
    g = lum + (g - lum) * saturation;
    b = lum + (b - lum) * saturation;

    if (preserveFace && lum > 55 && lum < 210) {
      r = lum + (r - lum) * 0.96;
      g = lum + (g - lum) * 0.96;
      b = lum + (b - lum) * 0.96;
    }

    data[i] = clamp(r);
    data[i + 1] = clamp(g);
    data[i + 2] = clamp(b);
  }

  ctx.putImageData(imageData, 0, 0);
  return canvas;
}

function applyDenoise(canvas, amount, preserveFace, progressCallback) {
  if (amount <= 0) return canvas;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const base = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const blurred = createBlurredImageData(canvas, amount > 9 ? 1.15 : 0.85);
  const src = base.data;
  const blur = blurred.data;
  const blend = (preserveFace ? Math.min(amount, 8) : amount) / 70;

  for (let i = 0; i < src.length; i += 4) {
    if (i % Math.max(1, canvas.width * 1000) === 0) progressCallback?.(44);
    const lum = 0.299 * src[i] + 0.587 * src[i + 1] + 0.114 * src[i + 2];
    const edge = Math.abs(src[i] - blur[i]) + Math.abs(src[i + 1] - blur[i + 1]) + Math.abs(src[i + 2] - blur[i + 2]);
    const localBlend = edge > 24 ? blend * 0.28 : lum < 90 ? blend * 1.12 : blend;
    src[i] = clamp(src[i] * (1 - localBlend) + blur[i] * localBlend);
    src[i + 1] = clamp(src[i + 1] * (1 - localBlend) + blur[i + 1] * localBlend);
    src[i + 2] = clamp(src[i + 2] * (1 - localBlend) + blur[i + 2] * localBlend);
  }

  ctx.putImageData(base, 0, 0);
  return canvas;
}

function applyUnsharpMask(canvas, amount, clarity, blurRadius, preserveFace, progressCallback) {
  if (amount <= 0 && clarity <= 0) return canvas;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const original = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const blurred = createBlurredImageData(canvas, blurRadius);
  const src = original.data;
  const blur = blurred.data;
  const sharpStrength = amount / 90;
  const clarityStrength = clarity / 165;

  for (let i = 0; i < src.length; i += 4) {
    if (i % Math.max(1, canvas.width * 1000) === 0) progressCallback?.(68);
    const dr = src[i] - blur[i];
    const dg = src[i + 1] - blur[i + 1];
    const db = src[i + 2] - blur[i + 2];
    const lum = 0.299 * src[i] + 0.587 * src[i + 1] + 0.114 * src[i + 2];
    const faceMultiplier = preserveFace && lum > 70 && lum < 220 ? 0.8 : 1;
    const strength = (sharpStrength + clarityStrength) * faceMultiplier;

    src[i] = clamp(src[i] + dr * strength);
    src[i + 1] = clamp(src[i + 1] + dg * strength);
    src[i + 2] = clamp(src[i + 2] + db * strength);
  }

  ctx.putImageData(original, 0, 0);
  return canvas;
}

async function createLocalEnhancedImage(file, options) {
  const { scale, preserveFace, presetId, imageType, proPolish, faceLockLevel, progressCallback } = options;
  const dataUrl = await readFileAsDataURL(file);
  const image = await loadImageElement(dataUrl);
  const target = getTargetSize(image.naturalWidth || image.width, image.naturalHeight || image.height, scale);
  const config = buildLocalConfig({ presetId, imageType, preserveFace, proPolish, faceLockLevel });

  progressCallback?.(8);
  const canvas = progressiveUpscale(image, target.width, target.height, progressCallback);

  progressCallback?.(36);
  applyToneMap(canvas, config, preserveFace);

  progressCallback?.(48);
  applyDenoise(canvas, config.denoise, preserveFace, progressCallback);

  progressCallback?.(64);
  applyUnsharpMask(canvas, config.sharpen, config.clarity, config.blurRadius, preserveFace, progressCallback);

  if (config.secondPass) {
    progressCallback?.(82);
    applyUnsharpMask(
      canvas,
      Math.max(0, config.sharpen - 8),
      Math.max(0, config.clarity - 6),
      preserveFace ? 0.95 : 1.1,
      true,
      progressCallback
    );
  }

  progressCallback?.(94);
  const mime = file.type === "image/png" ? "image/png" : "image/jpeg";
  const output = canvas.toDataURL(mime, file.type === "image/png" ? undefined : 0.97);
  return { output, target };
}

async function logUsage(metadata) {
  try {
    await fetch("/api/usage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ metadata })
    });
  } catch {
    // نتجاهل الخطأ حتى لا تتعطل تجربة المستخدم.
  }
}

export default function ImageStudio() {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [resultUrl, setResultUrl] = useState("");
  const [fileInfo, setFileInfo] = useState(null);
  const [presetId, setPresetId] = useState("ultra_preserve");
  const [imageType, setImageType] = useState("portrait");
  const [scale, setScale] = useState(4);
  const [preserveFace, setPreserveFace] = useState(true);
  const [faceLockLevel, setFaceLockLevel] = useState("strict");
  const [proPolish, setProPolish] = useState(true);
  const [coach, setCoach] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [status, setStatus] = useState("جاهز لاستقبال صورة");
  const [progress, setProgress] = useState(0);
  const [compare, setCompare] = useState(50);
  const [error, setError] = useState("");
  const [aiStatus, setAiStatus] = useState(null);
  const [autoDownload, setAutoDownload] = useState(false);

  const selectedPreset = useMemo(() => AI_PRESETS.find((preset) => preset.id === presetId) || AI_PRESETS[0], [presetId]);
  const selectedType = useMemo(() => IMAGE_TYPES.find((item) => item.id === imageType) || IMAGE_TYPES[0], [imageType]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  useEffect(() => {
    async function checkStatus() {
      try {
        const response = await fetch("/api/ai/status");
        const data = await response.json();
        setAiStatus(data);
      } catch {
        setAiStatus({ configured: false });
      }
    }
    checkStatus();
  }, []);

  useEffect(() => {
    if (!isProcessing) return undefined;
    const interval = setInterval(() => {
      setProgress((current) => {
        if (current < 24) return current + 2;
        if (current < 74) return current + 1;
        if (current < 92) return current + 0.3;
        return current;
      });
    }, 900);
    return () => clearInterval(interval);
  }, [isProcessing]);

  useEffect(() => {
    function handlePaste(event) {
      const item = Array.from(event.clipboardData?.items || []).find((entry) => entry.type.startsWith("image/"));
      const pastedFile = item?.getAsFile?.();
      if (pastedFile) acceptFile(pastedFile);
    }
    window.addEventListener("paste", handlePaste);
    return () => window.removeEventListener("paste", handlePaste);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [previewUrl]);

  async function acceptFile(nextFile) {
    if (!nextFile) return;
    setError("");

    if (!nextFile.type.startsWith("image/")) {
      setError("من فضلك ارفع صورة فقط بصيغة JPG أو PNG أو WEBP.");
      return;
    }

    if (nextFile.size > MAX_FILE_SIZE) {
      setError("الصورة كبيرة جدًا. حاول ترفع صورة أقل من 14MB لضمان معالجة مستقرة.");
      return;
    }

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    const objectUrl = URL.createObjectURL(nextFile);
    const size = await loadImageSize(objectUrl);

    setFile(nextFile);
    setPreviewUrl(objectUrl);
    setResultUrl("");
    setCompare(50);
    setProgress(0);
    const nextCoach = buildQualityCoach(nextFile, size);
    setFileInfo({
      name: nextFile.name,
      type: nextFile.type || "image",
      size: formatBytes(nextFile.size),
      width: size.width,
      height: size.height
    });
    setCoach(nextCoach);
    setStatus("تم رفع الصورة. استخدم Auto Quality Coach لتطبيق أفضل إعداد تلقائي.");
  }

  function onDrop(event) {
    event.preventDefault();
    event.stopPropagation();
    setDragActive(false);
    acceptFile(event.dataTransfer.files?.[0]);
  }

  function onDrag(event) {
    event.preventDefault();
    event.stopPropagation();
    if (event.type === "dragenter" || event.type === "dragover") setDragActive(true);
    if (event.type === "dragleave") setDragActive(false);
  }

  function resetImage() {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(null);
    setPreviewUrl("");
    setResultUrl("");
    setFileInfo(null);
    setCoach(null);
    setCompare(50);
    setProgress(0);
    setError("");
    setStatus("جاهز لاستقبال صورة جديدة");
  }

  function applyCoachRecommendation() {
    if (!coach) return;
    setPresetId(coach.suggestedPreset);
    setImageType(coach.suggestedType);
    setScale(coach.suggestedScale);
    setPreserveFace(true);
    setFaceLockLevel("strict");
    setProPolish(true);
    setStatus("تم تطبيق توصية Auto Quality Coach. ابدأ التحسين الآن.");
  }

  async function enhanceWithAI() {
    if (!file) {
      setError("ارفع صورة الأول.");
      return;
    }

    if (aiStatus && !aiStatus.configured) {
      setError("مفاتيح AI غير مضبوطة. أضف REPLICATE_API_TOKEN و REPLICATE_MODEL داخل .env.local ثم أعد تشغيل المشروع.");
      return;
    }

    const startedAt = performance.now();
    setIsProcessing(true);
    setError("");
    setResultUrl("");
    setProgress(6);
    setStatus("جاري تجهيز الصورة وإرسالها لمحرك AI الاحترافي...");

    try {
      const image = await readFileAsDataURL(file);
      setProgress(18);
      setStatus("AI يعمل الآن على رفع الجودة حسب نوع الصورة المختار...");

      const response = await fetch("/api/ai/enhance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          image,
          scale,
          preserveFace,
          preset: selectedPreset.id,
          imageType,
          faceLockLevel,
          proPolish
        })
      });

      const data = await response.json();
      if (!response.ok || !data?.ok) throw new Error(data?.message || "تعذر تحسين الصورة بالذكاء الاصطناعي.");

      const outputUrl = Array.isArray(data.output) ? data.output[0] : data.output;
      if (!outputUrl) throw new Error("AI لم يرجع رابط صورة محسنة.");

      setResultUrl(outputUrl);
      setProgress(100);
      setStatus("تم تحسين الصورة بالـ AI الحقيقي. قارن النتيجة وحمّلها الآن.");

      await logUsage({
        mode: "ai_only",
        preset: selectedPreset.name,
        scale,
        preserveFace,
        imageType,
        faceLockLevel,
        proPolish,
        processingMs: Math.round(performance.now() - startedAt),
        resultSize: "remote_ai_output"
      });

      if (autoDownload) setTimeout(() => downloadResultFromUrl(outputUrl), 600);
    } catch (err) {
      setError(err.message || "حدث خطأ أثناء تحسين الصورة.");
      setStatus("لم تكتمل المعالجة. راجع مفاتيح AI أو جرّب صورة أصغر.");
    } finally {
      setIsProcessing(false);
    }
  }

  async function enhanceLocally() {
    if (!file) {
      setError("ارفع صورة الأول.");
      return;
    }

    const startedAt = performance.now();
    setIsProcessing(true);
    setError("");
    setResultUrl("");
    setProgress(6);
    setStatus("جاري تنفيذ Pipeline محلي أقوى لرفع الجودة بدون إرسال الصورة لأي مزود خارجي...");

    try {
      const { output, target } = await createLocalEnhancedImage(file, {
        scale,
        preserveFace,
        presetId,
        imageType,
        faceLockLevel,
        proPolish,
        progressCallback: setProgress
      });
      setResultUrl(output);
      setProgress(100);
      setStatus(`تم التحسين المحلي بنجاح حتى ${target.width} × ${target.height}. للنتائج الأضعف جدًا استخدم AI الحقيقي.`);
      await logUsage({
        mode: "local_fallback",
        preset: selectedPreset.name,
        scale,
        preserveFace,
        imageType,
        faceLockLevel,
        proPolish,
        processingMs: Math.round(performance.now() - startedAt),
        resultSize: "local_output"
      });
      if (autoDownload) setTimeout(() => downloadResultFromUrl(output), 450);
    } catch (err) {
      setError(err.message || "فشل التحسين المحلي. جرّب صورة أصغر أو صيغة مختلفة.");
      setStatus("لم تكتمل المعالجة المحلية.");
    } finally {
      setIsProcessing(false);
    }
  }

  async function downloadResultFromUrl(urlToDownload) {
    if (!urlToDownload) return;
    if (urlToDownload.startsWith("data:")) {
      const link = document.createElement("a");
      link.href = urlToDownload;
      link.download = `al-shaimaa-${presetId}-${Date.now()}.${file?.type === "image/png" ? "png" : "jpg"}`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      return;
    }
    try {
      const response = await fetch(urlToDownload);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `al-shaimaa-ai-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch {
      window.open(urlToDownload, "_blank", "noopener,noreferrer");
    }
  }

  function downloadResult() {
    downloadResultFromUrl(resultUrl);
  }

  return (
    <section className="studio-card ai-studio ultimate-studio">
      <div className="studio-header premium-header">
        <div>
          <span className="eyebrow">AI Pro Max Studio</span>
          <h2>نسخة أقوى: تحليل نوع الصورة + تحسين محلي متعدد المراحل + AI احترافي</h2>
          <p>
            أضفنا اختيار نوع الصورة، Pipeline محلي أقوى لرفع الجودة على مراحل، وضبطًا أذكى للتنظيف والتفاصيل.
            النتيجة: جودة أعلى بشكل أوضح خاصة للصور الشخصية والقديمة والليلية، مع الحفاظ على الخصوصية وبدون سجل صور.
          </p>
        </div>
        <div className={aiStatus?.configured ? "mode-badge" : "mode-badge warning-badge"}>
          {aiStatus === null ? "Checking AI" : aiStatus.configured ? "AI Ready" : "AI Missing Keys"}
        </div>
      </div>

      <div className="quality-recommendation promax-recommendation">
        <strong>أفضل إعداد مقترح:</strong>
        <span>Ultra Preserve Face</span>
        <span>نوع الصورة: شخص</span>
        <span>4X / 4K</span>
        <span>Preserve Face ON</span>
      </div>

      <div className="studio-grid premium-grid">
        <div className="controls-panel premium-controls">
          <div
            className={dragActive ? "dropzone premium-drop active" : "dropzone premium-drop"}
            onDragEnter={onDrag}
            onDragLeave={onDrag}
            onDragOver={onDrag}
            onDrop={onDrop}
            onClick={() => inputRef.current?.click()}
            role="button"
            tabIndex={0}
          >
            <input
              ref={inputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              hidden
              onChange={(event) => acceptFile(event.target.files?.[0])}
            />
            <div className="upload-icon">✦</div>
            <h3>{dragActive ? "سيب الصورة هنا" : "ارفع الصورة أو اسحبها هنا"}</h3>
            <p>JPG / PNG / WEBP — ويمكنك لصق صورة مباشرة بـ Ctrl + V</p>
          </div>

          {fileInfo && (
            <div className="info-box rich-info">
              <span><b>الملف:</b> {fileInfo.name}</span>
              <span><b>المقاس:</b> {fileInfo.width} × {fileInfo.height}</span>
              <span><b>الحجم:</b> {fileInfo.size}</span>
            </div>
          )}

          {coach && (
            <div className="coach-card">
              <div className="coach-score">
                <strong>{coach.score}%</strong>
                <span>Quality Coach</span>
              </div>
              <div className="coach-copy">
                <b>التوصية الذكية</b>
                <p>{coach.notes[0]}</p>
                <small>Preset مقترح + نوع الصورة + قوة الرفع سيتم ضبطهم تلقائيًا.</small>
              </div>
              <button type="button" className="coach-btn" onClick={applyCoachRecommendation}>
                طبق أفضل إعداد
              </button>
            </div>
          )}

          <div className="control-block">
            <label>Preset الجودة</label>
            <div className="filters-list preset-list ultimate-preset-list">
              {AI_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  className={preset.id === presetId ? "filter-chip active preset-card" : "filter-chip preset-card"}
                  type="button"
                  onClick={() => setPresetId(preset.id)}
                >
                  <span className="preset-tag">{preset.tag}</span>
                  <strong>{preset.name}</strong>
                  <small>{preset.desc}</small>
                </button>
              ))}
            </div>
          </div>

          <div className="control-block">
            <label>نوع الصورة</label>
            <div className="type-grid">
              {IMAGE_TYPES.map((type) => (
                <button
                  key={type.id}
                  type="button"
                  className={type.id === imageType ? "type-chip active" : "type-chip"}
                  onClick={() => setImageType(type.id)}
                >
                  <strong>{type.name}</strong>
                  <small>{type.desc}</small>
                </button>
              ))}
            </div>
          </div>

          <div className="control-block">
            <label>قوة رفع الجودة</label>
            <div className="segmented three-options">
              {QUALITY_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className={scale === option.id ? "active" : ""}
                  onClick={() => setScale(option.id)}
                  title={option.hint}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div className="control-block">
            <div className="toggle-row premium-toggle">
              <div>
                <label>Preserve Face</label>
                <p>مهم جدًا للصور الشخصية حتى لا يغير الوجه أو ملامحه بشكل ملحوظ.</p>
              </div>
              <button type="button" className={preserveFace ? "switch on" : "switch"} onClick={() => setPreserveFace((value) => !value)}>
                <span />
              </button>
            </div>
          </div>

          <div className="control-block">
            <label>مستوى حماية الملامح</label>
            <div className="face-lock-grid">
              {FACE_LOCK_LEVELS.map((level) => (
                <button
                  key={level.id}
                  type="button"
                  className={faceLockLevel === level.id ? "face-lock-chip active" : "face-lock-chip"}
                  onClick={() => setFaceLockLevel(level.id)}
                >
                  <strong>{level.label}</strong>
                  <small>{level.desc}</small>
                </button>
              ))}
            </div>
          </div>

          <div className="control-block">
            <div className="toggle-row premium-toggle">
              <div>
                <label>Pro Polish</label>
                <p>تمريرات إضافية لصقل الصورة وتقوية التفاصيل النهائية، يفضل تشغيله مع الصور المهمة.</p>
              </div>
              <button type="button" className={proPolish ? "switch on" : "switch"} onClick={() => setProPolish((value) => !value)}>
                <span />
              </button>
            </div>
          </div>

          <div className="control-block">
            <div className="toggle-row premium-toggle">
              <div>
                <label>تحميل تلقائي بعد التحسين</label>
                <p>يبدأ التحميل تلقائيًا بعد انتهاء المعالجة لو المتصفح يسمح بذلك.</p>
              </div>
              <button type="button" className={autoDownload ? "switch on" : "switch"} onClick={() => setAutoDownload((value) => !value)}>
                <span />
              </button>
            </div>
          </div>

          <div className="promax-note">
            <strong>توصية ذكية:</strong>
            <p>
              حالتك الآن: <b>{selectedPreset.name}</b> + <b>{selectedType.name}</b> + <b>{scale}X</b> + <b>{FACE_LOCK_LEVELS.find((level) => level.id === faceLockLevel)?.label}</b>.
              لو الصورة لشخص خليك على Ultra Preserve Face مع Preserve Face ON وPro Polish.
            </p>
          </div>

          <div className="action-stack">
            <button className="btn primary wide premium-btn" type="button" onClick={enhanceWithAI} disabled={isProcessing || !file}>
              {isProcessing ? "AI يعمل الآن..." : "ابدأ تحسين AI الحقيقي"}
            </button>
            <button className="btn ghost wide" type="button" onClick={enhanceLocally} disabled={isProcessing || !file}>
              تحسين محلي Pro Max
            </button>
            <button className="btn soft wide" type="button" onClick={downloadResult} disabled={!resultUrl}>
              تحميل الصورة المحسنة
            </button>
            <button className="btn ghost wide" type="button" onClick={resetImage} disabled={isProcessing && !file}>
              صورة جديدة
            </button>
          </div>

          {error && <div className="error-box">{error}</div>}

          <div className="info-panel">
            <strong>الخصوصية</strong>
            <p>Supabase لا يحفظ أي صورة أو رابط. يتم تسجيل استخدام عام فقط. التحسين المحلي لا يرسل الصورة خارج المتصفح.</p>
            {!aiStatus?.configured && <p className="setup-hint">لتفعيل AI: ضع REPLICATE_API_TOKEN و REPLICATE_MODEL في ملف .env.local.</p>}
          </div>
        </div>

        <div className="preview-panel premium-preview">
          <div className="preview-toolbar">
            <div>
              <strong>{status}</strong>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="progress-line"><i style={{ width: `${Math.min(100, progress)}%` }} /></div>
          </div>

          <div className="compare-box premium-compare">
            {!previewUrl && (
              <div className="empty-preview premium-empty">
                <b>ارفع صورة مهمة وجرب الإعداد الذكي المناسب لها</b>
                <span>لو صورة شخص: Ultra Preserve Face + شخص / سيلفي + 4X.</span>
              </div>
            )}
            {previewUrl && !resultUrl && (
              <img className={isProcessing ? "single-preview processing-preview" : "single-preview"} src={previewUrl} alt="معاينة الصورة" />
            )}
            {previewUrl && resultUrl && (
              <div className="before-after">
                <img src={previewUrl} alt="قبل" />
                <div className="after-layer" style={{ width: `${compare}%` }}>
                  <img src={resultUrl} alt="بعد" />
                </div>
                <span className="tag before-tag">قبل</span>
                <span className="tag after-tag">بعد</span>
              </div>
            )}
          </div>

          {previewUrl && resultUrl && (
            <label className="compare-slider premium-slider">
              <span>اسحب للمقارنة قبل / بعد</span>
              <input type="range" min="0" max="100" value={compare} onChange={(event) => setCompare(event.target.value)} />
            </label>
          )}

          <div className="result-details premium-details five-cols">
            <article>
              <strong>Preset</strong>
              <span>{selectedPreset.name}</span>
            </article>
            <article>
              <strong>نوع الصورة</strong>
              <span>{selectedType.name}</span>
            </article>
            <article>
              <strong>Scale</strong>
              <span>{scale}X</span>
            </article>
            <article>
              <strong>Face</strong>
              <span>{preserveFace ? "Preserved" : "Creative"}</span>
            </article>
            <article>
              <strong>Polish</strong>
              <span>{proPolish ? "ON" : "OFF"}</span>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
