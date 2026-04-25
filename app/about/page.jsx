import Nav from "../../components/Nav";
import Footer from "../../components/Footer";

export const metadata = { title: "عن الشيماء" };

export default function AboutPage() {
  return (
    <main>
      <Nav />
      <section className="page-wrap static-page">
        <span className="eyebrow">عن المشروع</span>
        <h1>الشيماء AI Premium لتحسين الصور بجودة عالية</h1>
        <p>
          المشروع مصمم كواجهة عربية احترافية لتحسين الصور بالذكاء الاصطناعي، رفع الدقة، مقارنة قبل وبعد،
          وتجربة رفع سهلة بالسحب والإفلات مع معاينة فورية.
        </p>
        <p>
          الهدف أن المستخدم يرفع صورته ويحصل على نتيجة أوضح وأنظف مع الحفاظ على الملامح قدر الإمكان،
          وليس توليد وجه جديد أو تغيير شكل الشخص.
        </p>
      </section>
      <Footer />
    </main>
  );
}
