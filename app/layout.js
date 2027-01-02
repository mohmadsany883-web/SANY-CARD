import '../globals.css';

export const metadata = {
  title: 'SANY CARD | متجرك الرقمي',
  description: 'متجر ساني كارد للبطاقات والألعاب والتطبيقات والاشتراكات الرقمية',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
