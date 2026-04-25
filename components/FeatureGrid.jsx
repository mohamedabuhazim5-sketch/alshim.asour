const features = [
  {
    title: "Auto Quality Coach",
    text: "بعد رفع الصورة، الموقع يحلل الحجم والدقة ويقترح أفضل Preset ونوع صورة وقوة رفع تلقائيًا."
  },
  {
    title: "Ultra Max Pipeline",
    text: "معالجة محلية متعددة المراحل: تكبير تدريجي، Tone Mapping، تنظيف نويز، Unsharp Mask، وتمريرات Pro Polish."
  },
  {
    title: "Face Lock صارم جدًا",
    text: "مستويات حماية للملامح: صارم جدًا، متوازن، أو تفاصيل أكثر، عشان تختار قوة الحفاظ على الوجه."
  },
  {
    title: "اختيار نوع الصورة",
    text: "شخص، منتج، صورة قديمة، ليلية، أو عامة. كل نوع له إعدادات مختلفة لتحسين النتيجة."
  },
  {
    title: "AI اختياري + محلي قوي",
    text: "استخدم Replicate للذكاء الاصطناعي الحقيقي أو اشتغل بالتحسين المحلي القوي بدون إرسال الصورة للخارج."
  },
  {
    title: "بدون سجل صور",
    text: "Supabase لا يحفظ أي صورة أو رابط. فقط استخدام عام بدون تخزين صور أو نتائج."
  }
];

export default function FeatureGrid() {
  return (
    <section className="page-wrap section-card" id="features">
      <div className="section-heading">
        <span>مميزات نسخة Ultra Max</span>
        <h2>أعلى نسخة للموقع حتى الآن</h2>
        <p>أضفنا طبقة توصية ذكية وتحكم أقوى في حماية الملامح وصقل نهائي للحصول على أفضل نتيجة ممكنة.</p>
      </div>
      <div className="features-grid">
        {features.map((feature) => (
          <article className="feature-card" key={feature.title}>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
