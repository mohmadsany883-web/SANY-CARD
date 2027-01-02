
const categories = [
  { icon: "🎮", name: "الألعاب", desc: "بطاقات وشحن الألعاب" },
  { icon: "💳", name: "البطاقات", desc: "بطاقات رقمية متنوعة" },
  { icon: "📱", name: "التطبيقات", desc: "تطبيقات وخدمات رقمية" },
  { icon: "⭐", name: "الاشتراكات", desc: "اشتراكات مميزة" },
  { icon: "📢", name: "السوشيال ميديا", desc: "خدمات التواصل الاجتماعي" },
  { icon: "🎁", name: "العروض", desc: "عروض وخصومات" },
];

const products = [
  { icon: "🎮", name: "بطاقات الألعاب", desc: "اكتشف بطاقات الألعاب الرقمية" },
  { icon: "💎", name: "بطاقات Google Play", desc: "بطاقات رقمية متنوعة" },
  { icon: "🍎", name: "بطاقات Apple", desc: "خدمات وبطاقات Apple" },
  { icon: "👑", name: "الاشتراكات الرقمية", desc: "اشتراكات وتطبيقات مميزة" },
];

export default function Home() {
  return (
    <main>
      <header>
        <div className="logo">
          SANY <span>CARD</span>
        </div>
        <div className="header-label">متجرك الرقمي المفضل ✨</div>
      </header>

      <section className="hero">
        <div className="tag">✦ أهلاً بك في SANY CARD</div>
        <h1>
          عالمك الرقمي
          <br />
          <span>بين يديك</span>
        </h1>
        <p>
          اكتشف البطاقات الرقمية والألعاب والتطبيقات
          والاشتراكات في مكان واحد.
        </p>
        <a href="#categories" className="hero-link">
          اكتشف الأقسام ←
        </a>
      </section>

      <section id="categories">
        <h2 className="section-title">
          تسوق حسب <span>القسم</span>
        </h2>

        <div className="categories">
          {categories.map((item) => (
            <div className="category" key={item.name}>
              <span className="category-icon">{item.icon}</span>
              <h3>{item.name}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="products">
        <h2 className="section-title">
          منتجات <span>SANY CARD</span>
        </h2>

        <div className="products">
          {products.map((item) => (
            <div className="product" key={item.name}>
              <div className="product-icon">{item.icon}</div>
              <h3>{item.name}</h3>
              <p>{item.desc}</p>
              <span className="product-label">قريباً</span>
            </div>
          ))}
        </div>
      </section>

      <section className="notice">
        <h2>💳 طرق الدفع</h2>
        <p>
          شام كاش وسيريتل كاش.
          يتم تأكيد الدفع ومراجعة التحويل قبل تسليم المنتجات الرقمية.
        </p>
      </section>

      <footer>
        <div className="logo">SANY <span>CARD</span></div>
        <p>جميع الحقوق محفوظة © SANY CARD 2027</p>
      </footer>
    </main>
  );
}
