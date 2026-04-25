import Nav from "../../components/Nav";
import Footer from "../../components/Footer";

export const metadata = { title: "شروط الاستخدام" };

export default function TermsPage() {
  return (
    <main>
      <Nav />
      <section className="page-wrap static-page">
        <span className="eyebrow">الشروط</span>
        <h1>شروط الاستخدام</h1>
        <p>
          الموقع مخصص لتحسين جودة الصور المملوكة للمستخدم أو التي لديه حق استخدامها. لا تستخدم الخدمة في تعديل صور أشخاص بدون موافقتهم أو في إنشاء محتوى مضلل.
        </p>
        <p>
          نتائج AI قد تختلف حسب جودة الصورة الأصلية، لذلك تم توفير مقارنة قبل وبعد قبل تحميل النتيجة.
        </p>
      </section>
      <Footer />
    </main>
  );
}
