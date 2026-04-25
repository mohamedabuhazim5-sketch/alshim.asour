import Nav from "../../components/Nav";
import Footer from "../../components/Footer";

const checks = [
  "شغّل npm install ثم npm run dev للتجربة المحلية.",
  "انسخ .env.example إلى .env.local وضع مفاتيح Replicate لو تريد AI الحقيقي.",
  "شغّل database/supabase.sql إذا كنت تريد تسجيل الاستخدام فقط بدون صور.",
  "لا تنشئ Storage Bucket للصور لأن النسخة مصممة بدون سجل صور.",
  "أفضل إعداد للصور الشخصية: Ultra Preserve Face + شخص / سيلفي + 4X + Face Lock صارم جدًا."
];

export default function SetupPage() {
  return (
    <main>
      <Nav />
      <section className="page-wrap static-page setup-page">
        <span className="eyebrow">Setup Checklist</span>
        <h1>تشغيل الشيماء Ultra Max Complete</h1>
        <p>هذه الصفحة مختصرة لتجهيز المشروع بسرعة بدون لوحة تحكم وبدون أي سجل صور.</p>
        <div className="setup-grid">
          {checks.map((item, index) => (
            <article className="setup-card" key={item}>
              <b>{String(index + 1).padStart(2, "0")}</b>
              <p>{item}</p>
            </article>
          ))}
        </div>
        <div className="info-panel setup-code">
          <strong>أوامر التشغيل</strong>
          <pre>{`npm install\nnpm run dev`}</pre>
        </div>
      </section>
      <Footer />
    </main>
  );
}
