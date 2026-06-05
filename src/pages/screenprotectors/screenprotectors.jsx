import React, { useState } from "react";
import { IoSearch, IoPersonCircle, IoCart, IoChevronUp, IoCartOutline, IoOptions, IoCheckmarkCircle } from "react-icons/io5";
import { useCart } from "../../context/CartContext";
import "./screenprotectors.css";

const protectorHeroImg = "";

const tempered9h = "/src/pages/screenprotectors/images/aebe2156774ffd9fe1c08d5ec5d73a7a.jpg";
const privetacyScreen = "/src/pages/screenprotectors/images/9f87bbf6e9e1755d3c057839570bb4fc.jpg";
const antiGlare = "/src/pages/screenprotectors/images/ca6597e919bf9898fbbf5e6dd0ab960b.jpg";
const blueLightScreen = "/src/pages/screenprotectors/images/e9933a92043458948bf1ad0ef91d91f0.jpg";
const ceramicScreen = "/src/pages/screenprotectors/images/aebe2156774ffd9fe1c08d5ec5d73a7a.jpg";
const samsungScreen = "/src/pages/screenprotectors/images/9f87bbf6e9e1755d3c057839570bb4fc.jpg";
const ipadScreen = "/src/pages/screenprotectors/images/6cec69419822f7a9a0a4a95c2f496daa.jpg";
const tabletScreen = "/src/pages/screenprotectors/images/d55e55e70e19cf270fa74ae4bd6d37a4.jpg";
const watchScreen = "/src/pages/screenprotectors/images/fe033763b90048c828d02ad7597ba240.jpg";

const filterTabs = ["All Protectors", "Tempered Glass", "Privacy Screen", "Anti-Glare", "Blue Light Filter"];

const protectorTypes = [
  { name: "Mobile Screen", count: 156, checked: true },
  { name: "Tempered Glass", count: 89 },
  { name: "Privacy Screen", count: 67 },
  { name: "Anti-Glare", count: 52 },
  { name: "Blue Light Filter", count: 43 },
  { name: "iPad/Tablet", count: 38 },
  { name: "Smartwatch", count: 21 },
];

const materials = [
  { name: "Tempered Glass 9H", count: 98 },
  { name: "Tempered Glass 11D", count: 76 },
  { name: "Matte Finish", count: 54 },
  { name: "Ceramic Coating", count: 39 },
];

const products = [
  { id: 1, title: "iPhone 15 Pro – Tempered Glass Screen Guard", price: "₹499", img: "/src/pages/screenprotectors/images/e9933a92043458948bf1ad0ef91d91f0.jpg", rating: 4.8, reviews: 924, tag: "BESTSELLER" },
  { id: 2, title: "Galaxy S24 Ultra – Privacy Screen Protector", price: "₹699", img: "/src/pages/screenprotectors/images/ca6597e919bf9898fbbf5e6dd0ab960b.jpg", rating: 4.7, reviews: 431, tag: "NEW" },
  { id: 3, title: "iPad Air 5 – Anti-Glare Screen Guard", price: "₹899", img: "/src/pages/screenprotectors/images/aebe2156774ffd9fe1c08d5ec5d73a7a.jpg", rating: 4.6, reviews: 212, tag: "NEW" },
  { id: 4, title: "iPhone 14 Pro – Blue Light Filter Screen", price: "₹599", img: "/src/pages/screenprotectors/images/4b8b29d91993d3cba15b64776f825e8e.jpg", rating: 4.4, reviews: 186, tag: null },
  { id: 5, title: "Pixel 8 Pro – Ceramic Coated Protector", price: "₹799", img: "/src/pages/screenprotectors/images/1ad4daaa4eed340ebdcfff9d49f5a901.jpg", rating: 4.5, reviews: 98, tag: null },
  { id: 6, title: "Galaxy S24 – Standard Glass Protector", price: "₹449", img: "/src/pages/screenprotectors/images/fe033763b90048c828d02ad7597ba240.jpg", rating: 4.6, reviews: 617, tag: null },
  { id: 7, title: "iPad Pro 12.9″ – Matte Finish Guard", price: "₹1,299", img: "/src/pages/screenprotectors/images/d55e55e70e19cf270fa74ae4bd6d37a4.jpg", rating: 4.7, reviews: 204, tag: null },
  { id: 8, title: "Samsung Tab S9 – Tempered Glass Screen", price: "₹799", img: "/src/pages/screenprotectors/images/6cec69419822f7a9a0a4a95c2f496daa.jpg", rating: 4.9, reviews: 307, tag: "HOT" },
  { id: 9, title: "iPhone 13 – Ultra-Clear Protector", price: "₹399", img: "/src/pages/screenprotectors/images/e21907f16b4336083204a3ed9c3ec704.jpg", rating: 4.5, reviews: 143, tag: null },
  { id: 10, title: "OnePlus 12 – Privacy Glass Guard", price: "₹549", img: "/src/pages/screenprotectors/images/9f87bbf6e9e1755d3c057839570bb4fc.jpg", rating: 4.6, reviews: 89, tag: null },
  { id: 11, title: "Apple Watch Series 9 – Sapphire Glass", price: "₹649", img: "/src/pages/screenprotectors/images/f5d9d08f21a3da5ea166460e4010cdd9.jpg", rating: 4.7, reviews: 156, tag: null },
  { id: 12, title: "Xiaomi 14 – Anti-Blue Light Screen", price: "₹499", img: "/src/pages/screenprotectors/images/15e4f879eb00cbe326032af4e5cf77dd.jpg", rating: 4.4, reviews: 72, tag: null },
];

function Stars({ reviews }) {
  return (
    <div className="sp-stars-row">
      <span className="sp-stars">★★★★★</span>
      <span className="sp-rating-count">({reviews})</span>
    </div>
  );
}

function ProductCard({ p, onAddToCart }) {
  return (
    <div className="sp-card">
      <div className="sp-card-media">
        {p.tag && (
          <span className={`sp-tag ${p.tag === "HOT" ? "sp-tag-hot" : p.tag === "NEW" ? "sp-tag-new" : ""}`}>
            {p.tag}
          </span>
        )}
        <img src={p.img} alt={p.title} loading="lazy" />
      </div>
      <div className="sp-card-body">
        <Stars reviews={p.reviews} />
        <h3>{p.title}</h3>
        <div className="sp-card-price">{p.price}</div>
        <button className="sp-add-btn" onClick={() => onAddToCart(p)}><IoCartOutline /> Add to Cart</button>
      </div>
    </div>
  );
}

import Header from "../../components/Header";

export default function ScreenProtectors() {
  const { addToCart } = useCart();
  const [toastMessage, setToastMessage] = useState("");

  const handleAddToCart = (p) => {
    const lower = p.title.toLowerCase();
    let brand = "Apple";
    let model = "iPhone 15 Pro";
    
    if (lower.includes("iphone 15 pro")) {
      brand = "Apple";
      model = "iPhone 15 Pro";
    } else if (lower.includes("iphone 14 pro")) {
      brand = "Apple";
      model = "iPhone 14 Pro";
    } else if (lower.includes("iphone 13")) {
      brand = "Apple";
      model = "iPhone 13";
    } else if (lower.includes("iphone 15")) {
      brand = "Apple";
      model = "iPhone 15";
    } else if (lower.includes("galaxy s24 ultra") || lower.includes("s24 ultra")) {
      brand = "Samsung";
      model = "Galaxy S24 Ultra";
    } else if (lower.includes("galaxy s24") || lower.includes("s24")) {
      brand = "Samsung";
      model = "Galaxy S24";
    } else if (lower.includes("pixel 8 pro")) {
      brand = "Google";
      model = "Pixel 8 Pro";
    } else if (lower.includes("ipad pro")) {
      brand = "Apple";
      model = "iPad Pro 12.9″";
    } else if (lower.includes("ipad air")) {
      brand = "Apple";
      model = "iPad Air 5";
    } else if (lower.includes("samsung tab")) {
      brand = "Samsung";
      model = "Galaxy Tab S9";
    } else if (lower.includes("watch")) {
      brand = "Apple";
      model = "Apple Watch Series 9";
    } else if (lower.includes("oneplus")) {
      brand = "OnePlus";
      model = "OnePlus 12";
    } else if (lower.includes("xiaomi")) {
      brand = "Xiaomi";
      model = "Xiaomi 14";
    }

    addToCart(p, 1, {
      brand,
      model,
      type: "screen protector"
    });

    setToastMessage(`Added ${p.title} (${brand} ${model}) to cart!`);
    setTimeout(() => setToastMessage(""), 3000);
  };

  const [sortBy, setSortBy] = useState("popularity");

  return (
    <div className="sp">
      <Header />

      {toastMessage && (
        <div className="sp-toast">
          <IoCheckmarkCircle className="sp-toast-icon" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Shared Page Content Container */}
      <div className="shared-container">
        {/* Hero */}
        <section className="sp-hero">
          <div className="sp-hero-left">
            <div className="sp-hero-badge">CRYSTAL CLEAR PROTECTION</div>
            <h1>Clarity<br />Redefined.</h1>
            <p>Premium screen protection engineered for crystal clarity and maximum durability. Advanced glass technology with scratch resistance, anti-fingerprint coating, and perfect touch responsiveness.</p>
            <div className="sp-hero-btns">
              <button className="sp-hero-primary">Shop All →</button>
              <span className="sp-hero-rating">★ 4.7 Average Rating</span>
            </div>
          </div>
          <div className="sp-hero-right">
            <div className="sp-hero-right-bg" style={{ backgroundImage: `url(${protectorHeroImg})` }} />
            <div className="sp-hero-new-arrival">
              <span className="sp-new-arrival-tag">TECH SERIES</span>
              <div className="sp-new-arrival-title">Premium Glass</div>
              <div className="sp-new-arrival-sub">Shop Collection</div>
            </div>
          </div>
        </section>

        {/* Filter tabs */}
        <div className="sp-filter-row">
          <div className="sp-filter-tabs">
            {filterTabs.map((tab, i) => (
              <button key={tab} className={`sp-filter-tab ${i === 0 ? "sp-filter-tab-active" : ""}`}>{tab}</button>
            ))}
          </div>
          <button className="sp-more-filters"><IoOptions /> More Filters</button>
        </div>

        {/* Main layout */}
        <div className="sp-layout">
          {/* Sidebar */}
          <aside className="sp-sidebar">
            <div className="sp-filter-group">
              <div className="sp-filter-head">
                <h4>Protector Type</h4>
                <IoChevronUp className="sp-caret" />
              </div>
              <div className="sp-filter-list">
                {protectorTypes.map((c) => (
                  <div className="sp-filter-item" key={c.name}>
                    <label>
                      <input type="checkbox" defaultChecked={c.checked} />
                      {c.name}
                    </label>
                    <span className="sp-filter-count">{c.count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="sp-filter-group">
              <div className="sp-filter-head">
                <h4>Material</h4>
                <IoChevronUp className="sp-caret" />
              </div>
              <div className="sp-chip-group">
                {materials.map((m, i) => (
                  <button key={m.name} className={`sp-chip ${i === 0 ? "sp-chip-active" : ""}`}>{m.name}</button>
                ))}
              </div>
            </div>

            <div className="sp-filter-group">
              <div className="sp-filter-head">
                <h4>Compatibility</h4>
                <IoChevronUp className="sp-caret" />
              </div>
              <div className="sp-chip-group">
                {["iPhone 15", "iPhone 14", "Galaxy S24", "iPad", "Smartwatch"].map((m) => (
                  <button key={m} className="sp-chip">{m}</button>
                ))}
              </div>
            </div>
          </aside>

          {/* Content */}
          <main className="sp-content">
            <div className="sp-toolbar">
              <div className="sp-toolbar-info">Find Your Fit</div>
              <div className="sp-sort">
                <span>Sort by:</span>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option value="popularity">Popularity</option>
                  <option value="newest">Newest</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Product grid */}
            <div className="sp-grid">
              {products.map((p) => <ProductCard key={p.id} p={p} onAddToCart={handleAddToCart} />)}
            </div>

            <div className="sp-load">
              <button className="sp-load-btn">Load More Protectors</button>
            </div>
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="sp-footer">
        <div className="shared-container sp-footer-inner">
          <div className="sp-footer-brand">
            <img src="/src/assets/logo.png" alt="IM Logo" className="sp-logo-img" style={{ height: '40px', marginBottom: '16px' }} />
            <p>Premium tech customization and protection. Designed with precision, built for aesthetics.</p>
            <div className="sp-socials">
              <a href="#">𝕏</a>
              <a href="#">ⓘ</a>
              <a href="#">▶</a>
            </div>
          </div>
          <div className="sp-footer-col">
            <h5>Shop</h5>
            <a href="/skins">All Skins</a>
            <a href="/cases">All Cases</a>
            <a href="/screenprotectors">Screen Protectors</a>
            <a href="/stickers">All Stickers</a>
            <a href="/#customize">Customize</a>
          </div>
          <div className="sp-footer-col">
            <h5>Support</h5>
            <a href="#">Help Center</a>
            <a href="#">Track Order</a>
            <a href="#">Returns</a>
            <a href="#">Installation Guides</a>
            <a href="#">Contact Us</a>
          </div>
          <div className="sp-footer-col">
            <h5>Company</h5>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
        <div className="shared-container sp-footer-bottom">
          <span>© 2024 GadgetWrap. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
