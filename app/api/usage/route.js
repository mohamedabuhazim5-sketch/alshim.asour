import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

function createSupabaseAdmin() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
}

function normalizeMode(value) {
  if (value === "local_fallback") return "local_fallback";
  if (value === "ai") return "ai";
  return "ai_only";
}

function normalizeImageType(value) {
  return ["portrait", "product", "old", "night", "general"].includes(value) ? value : null;
}

function normalizeFaceLock(value) {
  return ["strict", "balanced", "creative"].includes(value) ? value : null;
}

export async function POST(request) {
  try {
    const supabase = createSupabaseAdmin();
    if (!supabase) return NextResponse.json({ logged: false, message: "Supabase غير مضبوط بعد" });

    const body = await request.json();
    const metadata = body?.metadata || {};

    const payload = {
      mode: normalizeMode(metadata.mode),
      preset: metadata.preset || null,
      image_type: normalizeImageType(metadata.imageType),
      scale: Number(metadata.scale || 0) || null,
      preserve_face: Boolean(metadata.preserveFace),
      face_lock_level: normalizeFaceLock(metadata.faceLockLevel),
      pro_polish: Boolean(metadata.proPolish),
      result_size: metadata.resultSize || null,
      processing_ms: Number(metadata.processingMs || 0) || null,
      note: "no_image_history_no_links_no_storage"
    };

    const { error } = await supabase.from("usage_events").insert(payload);
    if (error) throw new Error(error.message);

    return NextResponse.json({ logged: true, noImageHistory: true });
  } catch (error) {
    return NextResponse.json({ logged: false, message: error?.message || "تعذر تسجيل الاستخدام" }, { status: 500 });
  }
}
