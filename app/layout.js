import '../globals.css';

export const metadata = {
  title: 'بطاقة ساني',
  description: 'متجر ساني كارد الرقمي',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
