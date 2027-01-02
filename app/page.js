"use client";

import { useMemo, useState } from "react";

const categories = [
  { icon: "🎮", name: "الألعاب", desc: "بطاقات وشحن الألعاب" },
  { icon: "💳", name: "البطاقات", desc: "بطاقات رقمية متنوعة" },
  { icon: "📱", name: "التطبيقات", desc: "تطبيقات وخدمات رقمية" },
  { icon: "⭐", name: "الاشتراكات", desc: "اشتراكات مميزة" },
  { icon: "📢", name: "السوشيال ميديا", desc: "خدمات التواصل الاجتماعي" },
  { icon: "🎁", name: "العروض", desc: "عروض وخصومات" },
];

const products = [
  { icon: "🎮", name: "بطاقات الألعاب", desc: "بطاقات وشحن ألعابك المفضلة", category: "الألعاب" },
  { icon: "💎", name: "Google Play", desc: "بطاقات Google Play الرقمية", category: "البطاقات" },
  { icon: "🍎", name: "بطاقات Apple", desc: "بطاقات وخدمات Apple", category: "البطاقات" },
  { icon: "👑", name: "الاشتراكات الرقمية", desc: "اشتراكات وتطبيقات مميزة", category: "الاشتراكات" },
  { icon: "📱", name: "التطبيقات", desc: "خدمات وتطبيقات رقمية", category: "التطبيقات" },
  { icon: "🚀", name: "خدمات السوشيال", desc: "خدمات منصات التواصل", category: "السوشيال ميديا" },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("الكل");
  const [cart, setCart] = useState(0);
  const [currency, setCurrency] = useState("USD");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.desc.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "الكل" ||
        product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  return (
    <main>
      <header style={{ flexWrap: "wrap" }}>
        <div className="logo">
          SANY <span>CARD</span>
        </div>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
          <button
            onClick={() => setCurrency(currency === "USD" ? "SYP" : "USD")}
            style={smallButton}
          >
            {currency === "USD" ? "💵 USD" : "🇸🇾 SYP"}
          </button>

          <button style={smallButton}>
            👤 حسابي
          </button>

          <button style={smallButton}>
            🛒 السلة ({cart})
          </button>
        </div>
      </header>

      <div style={welcomeBar}>
        ✨ أهلاً بك في متجر SANY CARD
      </div>

      <section className="hero">
        <div className="tag">✦ عالمك الرقمي يبدأ من هنا</div>

        <h1>
          كل احتياجاتك الرقمية
          <br />
          <span>في مكان واحد</span>
        </h1>

        <p>
          اكتشف بطاقات الألعاب والتطبيقات والاشتراكات والخدمات الرقمية
          بسهولة وأمان مع SANY CARD.
        </p>

        <a href="#products" className="hero-link">
          تسوق الآن ←
        </a>
      </section>

      <section className="notice" style={{ marginTop: 20 }}>
        <div style={{ fontSize: 13, color: "#9aa8c2" }}>
          💰 محفظتي في SANY CARD
        </div>
        <h2 style={{ margin: "8px 0", color: "#fff" }}>
          رصيدك يظهر بعد تسجيل الدخول
        </h2>
        <p>
          سجّل دخولك لمتابعة رصيدك وعمليات الشحن والشراء.
        </p>
        <button style={primaryButton}>
          تسجيل الدخول / إنشاء حساب
        </button>
      </section>

      <section id="categories">
        <h2 className="section-title">
          تسوق حسب <span>القسم</span>
        </h2>

        <div className="categories">
          {categories.map((item) => (
            <button
              key={item.name}
              className="category"
              onClick={() => {
                setSelectedCategory(item.name);
                document.getElementById("products")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              style={{ color: "inherit", fontFamily: "inherit", cursor: "pointer" }}
            >
              <span className="category-icon">{item.icon}</span>
              <h3>{item.name}</h3>
              <p>{item.desc}</p>
            </button>
          ))}
        </div>
      </section>

      <section id="products">
        <h2 className="section-title">
          منتجات <span>SANY CARD</span>
        </h2>

        <input
          type="search"
          placeholder="🔎 ابحث عن منتج..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={searchStyle}
        />

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "15px 0" }}>
          {["الكل", ...categories.map((c) => c.name)].map((name) => (
            <button
              key={name}
              onClick={() => setSelectedCategory(name)}
              style={{
                ...smallButton,
                background: selectedCategory === name
                  ? "linear-gradient(100deg,#287cff,#914dff)"
                  : "#11182a",
              }}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="products">
          {filteredProducts.map((item) => (
            <div className="product" key={item.name}>
              <div className="product-icon">{item.icon}</div>
              <h3>{item.name}</h3>
              <p>{item.desc}</p>
              <span className="product-label">قريباً</span>
              <button
                onClick={() => setCart((count) => count + 1)}
                style={{ ...primaryButton, width: "100%", marginTop: 14 }}
              >
                أضف إلى السلة
              </button>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p style={{ color: "#9aa8c2", textAlign: "center" }}>
            لم نعثر على منتجات مطابقة لبحثك.
          </p>
        )}
      </section>

      <section className="notice">
        <h2>💳 طرق الدفع</h2>
        <p>
          شام كاش وسيريتل كاش.
          تتم مراجعة إثبات التحويل قبل تأكيد الطلب وتسليم المنتج الرقمي.
        </p>
      </section>

      <footer>
        <div className="logo">SANY <span>CARD</span></div>
        <p>متجرك الرقمي المفضل ✨</p>
        <p>جميع الحقوق محفوظة © SANY CARD 2027</p>
      </footer>
    </main>
  );
}

const smallButton = {
  padding: "9px 13px",
  border: "1px solid #293754",
  borderRadius: 10,
  background: "#11182a",
  color: "#fff",
  cursor: "pointer",
  fontFamily: "inherit",
};

const primaryButton = {
  padding: "11px 18px",
  border: "none",
  borderRadius: 11,
  background: "linear-gradient(100deg,#287cff,#914dff)",
  color: "#fff",
  fontWeight: 800,
  cursor: "pointer",
  fontFamily: "inherit",
};

const searchStyle = {
  width: "100%",
  padding: 14,
  borderRadius: 12,
  border: "1px solid #293754",
  background: "#11182a",
  color: "#fff",
  fontSize: 15,
  fontFamily: "inherit",
};
