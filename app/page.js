"use client";

import { useMemo, useState } from "react";

const DEMO_RATE = 15000;

const categories = [
  { icon: "🎮", name: "الألعاب", desc: "بطاقات وشحن الألعاب" },
  { icon: "💳", name: "البطاقات", desc: "بطاقات رقمية متنوعة" },
  { icon: "📱", name: "التطبيقات", desc: "تطبيقات وخدمات رقمية" },
  { icon: "⭐", name: "الاشتراكات", desc: "اشتراكات مميزة" },
  { icon: "📢", name: "السوشيال ميديا", desc: "خدمات التواصل الاجتماعي" },
  { icon: "🎁", name: "العروض", desc: "عروض وخصومات" },
];

const products = [
  { id: 1, icon: "🎮", name: "بطاقات الألعاب", desc: "بطاقات وشحن ألعابك المفضلة", category: "الألعاب", price: 5 },
  { id: 2, icon: "💎", name: "Google Play", desc: "بطاقات Google Play الرقمية", category: "البطاقات", price: 10 },
  { id: 3, icon: "🍎", name: "بطاقات Apple", desc: "بطاقات وخدمات Apple", category: "البطاقات", price: 10 },
  { id: 4, icon: "👑", name: "الاشتراكات الرقمية", desc: "اشتراكات وتطبيقات مميزة", category: "الاشتراكات", price: 8 },
  { id: 5, icon: "📱", name: "التطبيقات", desc: "خدمات وتطبيقات رقمية", category: "التطبيقات", price: 4 },
  { id: 6, icon: "🚀", name: "خدمات السوشيال", desc: "خدمات منصات التواصل", category: "السوشيال ميديا", price: 3 },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("الكل");
  const [cart, setCart] = useState([]);
  const [currency, setCurrency] = useState("USD");

  const formatPrice = (price) => {
    if (currency === "SYP") {
      return `${Math.round(price * DEMO_RATE).toLocaleString("en-US")} ل.س`;
    }
    return `$${price.toFixed(2)}`;
  };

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

  const addToCart = (product) => {
    setCart((current) => {
      const exists = current.find((item) => item.id === product.id);

      if (exists) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { ...product, quantity: 1 }];
    });
  };

  const changeQuantity = (id, amount) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((current) => current.filter((item) => item.id !== id));
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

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

          <button
            style={smallButton}
            onClick={() => alert("تسجيل الحسابات سنضيفه في المرحلة القادمة")}
          >
            👤 حسابي
          </button>

          <button
            style={smallButton}
            onClick={() =>
              document.getElementById("cart")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            🛒 السلة ({cartCount})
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

        <button
          style={primaryButton}
          onClick={() => alert("التسجيل وإنشاء الحساب سنضيفهما لاحقاً")}
        >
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
              style={{
                color: "inherit",
                fontFamily: "inherit",
                cursor: "pointer",
              }}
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
                background:
                  selectedCategory === name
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
            <div className="product" key={item.id}>
              <div className="product-icon">{item.icon}</div>
              <h3>{item.name}</h3>
              <p>{item.desc}</p>

              <div style={{ color: "#65a5ff", fontWeight: 800, margin: "12px 0" }}>
                {formatPrice(item.price)}
              </div>

              <button
                onClick={() => addToCart(item)}
                style={{ ...primaryButton, width: "100%", marginTop: 14 }}
              >
                أضف إلى السلة 🛒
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

      <section id="cart" className="notice" style={{ marginTop: 25 }}>
        <h2>🛒 سلة المشتريات</h2>

        {cart.length === 0 ? (
          <p style={{ marginTop: 12 }}>
            سلتك فارغة حالياً. أضف المنتجات التي تريدها.
          </p>
        ) : (
          <>
            {cart.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 12,
                  padding: "14px 0",
                  borderBottom: "1px solid #293754",
                }}
              >
                <div>
                  <strong>{item.icon} {item.name}</strong>
                  <p style={{ margin: "5px 0", color: "#9aa8c2" }}>
                    {formatPrice(item.price)} للقطعة
                  </p>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <button
                    style={smallButton}
                    onClick={() => changeQuantity(item.id, -1)}
                  >
                    −
                  </button>

                  <strong>{item.quantity}</strong>

                  <button
                    style={smallButton}
                    onClick={() => changeQuantity(item.id, 1)}
                  >
                    +
                  </button>

                  <button
                    style={{ ...smallButton, color: "#ff7777" }}
                    onClick={() => removeFromCart(item.id)}
                  >
                    حذف
                  </button>
                </div>

                <strong>{formatPrice(item.price * item.quantity)}</strong>
              </div>
            ))}

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 10,
                flexWrap: "wrap",
                marginTop: 20,
                fontSize: 20,
                fontWeight: 900,
              }}
            >
              <span>الإجمالي:</span>
              <span style={{ color: "#65a5ff" }}>{formatPrice(total)}</span>
            </div>

            <button
              style={{ ...primaryButton, width: "100%", marginTop: 18 }}
              onClick={() =>
                alert("إتمام الطلب والدفع سنربطهما بعد تجهيز الحسابات والدفع")
              }
            >
              متابعة إتمام الطلب
            </button>
          </>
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

const welcomeBar = {
  textAlign: "center",
  padding: 12,
  color: "#9bbcff",
};
