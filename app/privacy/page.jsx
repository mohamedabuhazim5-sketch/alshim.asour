import Nav from "../../components/Nav";
import Footer from "../../components/Footer";

export const metadata = { title: "سياسة الخصوصية" };

export default function PrivacyPage() {
  return (
    <main>
      <Nav />
      <section className="page-wrap static-page">
        <span className="eyebrow">الخصوصية</span>
        <h1>سياسة الخصوصية</h1>
        <p>
          هذه النسخة لا تحفظ الصورة الأصلية أو الصورة الناتجة داخل Supabase، ولا تنشئ سجل صور أو روابط صور.
          Supabase يستخدم فقط لتسجيل استخدام عام بدون ملفات.
        </p>
        <p>
          عند الضغط على زر تحسين AI يتم إرسال الصورة إلى مزود الذكاء الاصطناعي الذي تضبطه في إعدادات المشروع،
          لذلك يجب توضيح ذلك للمستخدم في النسخة المنشورة تجاريًا.
        </p>
      </section>
      <Footer />
    </main>
  );
}
