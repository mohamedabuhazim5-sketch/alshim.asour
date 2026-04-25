export default function Nav() {
  return (
    <header className="topbar">
      <a className="brand" href="/">
        <img src="/logo.svg" alt="الشيماء" />
        <span>الشيماء</span>
      </a>
      <nav>
        <a href="/#studio">رفع الصورة</a>
        <a href="/#features">المميزات</a>
        <a href="/setup">التشغيل</a>
        <a href="/privacy">الخصوصية</a>
      </nav>
      <a className="nav-cta" href="/#studio">ابدأ الآن</a>
    </header>
  );
}
