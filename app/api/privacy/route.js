export const runtime = "nodejs";

export async function GET() {
  return Response.json({
    ok: true,
    app: "الشيماء Ultra Max Complete",
    noImageHistory: true,
    storesOriginalImage: false,
    storesEnhancedImage: false,
    storesImageLinks: false,
    usesSupabaseStorageForImages: false,
    supabasePurpose: "usage_metadata_only",
    aiNote: "عند تشغيل AI يتم إرسال الصورة لمزود الذكاء الاصطناعي وقت المعالجة فقط، ولا يتم حفظها في Supabase."
  });
}
