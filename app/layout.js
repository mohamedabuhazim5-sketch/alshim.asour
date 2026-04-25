import "./globals.css";

export const metadata = {
  title: "الشيماء AI Premium | تحسين الصور 4K بدون سجل صور",
  description:
    "موقع عربي احترافي لتحسين الصور بالـ AI الحقيقي، رفع جودة 4K، Preserve Face، وبدون حفظ سجل صور.",
  icons: {
    icon: "/logo.svg"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
