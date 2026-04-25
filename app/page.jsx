import ImageStudio from "../components/ImageStudio";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import FeatureGrid from "../components/FeatureGrid";

const steps = [
  "ارفع الصورة أو اسحبها داخل منطقة الرفع، أو الصقها مباشرة بـ Ctrl + V.",
  "اضغط طبق أفضل إعداد من Auto Quality Coach ليختار الموقع الإعداد المناسب تلقائيًا.",
  "لو الصورة لشخص: اجعل Face Lock على صارم جدًا وPreserve Face مفعّلًا.",
  "ابدأ AI الحقيقي لو مفعل، أو استخدم Ultra Max المحلي، ثم قارن قبل/بعد وحمّل النتيجة."
];

export default function HomePage() {
  return (
    <main>
      <Nav />
      <section className="hero-section page-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow">AI Ultra Max Image Enhancer</div>
          <h1>الشيماء — أعلى نسخة لرفع جودة الصور بشكل بناتي وفخم</h1>
          <p>
            نسخة Ultra Max تضيف توصية ذكية للصورة، تحكم أقوى في حماية الملامح، Pro Polish،
            وتحسين محلي متعدد المراحل مع AI اختياري. كل ده بدون لوحة تحكم وبدون سجل صور.
          </p>
          <div className="hero-actions">
            <a href="#studio" className="btn primary">ابدأ تحسين صورة</a>
            <a href="#workflow" className="btn ghost">أفضل إعدادات</a>
          </div>
          <div className="trust-row">
            <span>Auto Quality Coach</span>
            <span>Ultra Max</span>
            <span>Strict Face Lock</span>
            <span>No Image History</span>
          </div>
        </div>
        <div className="hero-card" aria-label="عرض مميزات الموقع">
          <div className="phone-preview">
            <div className="photo-skeleton photo-before">Before</div>
            <div className="photo-skeleton photo-after">Ultra Max</div>
          </div>
          <div className="mini-stats">
            <div><strong>Coach</strong><span>توصية ذكية</span></div>
            <div><strong>Face</strong><span>حماية صارمة</span></div>
            <div><strong>AI</strong><span>اختياري</span></div>
          </div>
        </div>
      </section>

      <section className="page-wrap" id="studio">
        <ImageStudio />
      </section>

      <FeatureGrid />

      <section className="page-wrap section-card" id="workflow">
        <div className="section-heading">
          <span>أفضل طريقة للحصول على أعلى جودة</span>
          <h2>الإعدادات المقترحة للصور المهمة</h2>
          <p>هذه الخطوات تعطي أفضل نتيجة للصور الشخصية والقديمة والصور الضعيفة.</p>
        </div>
        <div className="steps-grid">
          {steps.map((step, index) => (
            <article className="step-card" key={step}>
              <b>{String(index + 1).padStart(2, "0")}</b>
              <p>{step}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-wrap business-section" id="privacy">
        <div>
          <span className="eyebrow">خصوصية بدون سجل صور</span>
          <h2>Supabase للاستخدام فقط وليس لتخزين الصور</h2>
          <p>
            لا يوجد جدول للصور ولا Storage Bucket للصور ولا حفظ روابط. عند استخدام AI، الصورة تُرسل لمزود AI وقت المعالجة فقط،
            أما Supabase فيسجل نوع العملية ووقت المعالجة بدون الصورة نفسها.
          </p>
        </div>
        <div className="business-list">
          <span>No Image Storage</span>
          <span>No Image Links</span>
          <span>Usage Only</span>
          <span>Ultra Max Output</span>
        </div>
      </section>
      <Footer />
    </main>
  );
}
