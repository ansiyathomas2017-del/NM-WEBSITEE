import React, { useState } from "react";
import { IoSearch, IoPersonCircle, IoCart, IoChevronUp, IoCartOutline, IoOptions, IoCheckmarkCircle } from "react-icons/io5";
import { useCart } from "../../context/CartContext";
import "./cases1.css";

const caseHeroImg = "https://i.pinimg.com/1200x/3e/4a/69/3e4a695e6ef00ec28a70eb7553a1ac84.jpg";
const newArrivalImg = "https://i.pinimg.com/1200x/dc/03/02/dc0302337dcc48b8b95f08bc00d0e9e0.jpg";

const clearTripCase = "https://i.pinimg.com/736x/ff/ff/55/ffff55b0d4bcb546c3a7402949af3f90.jpg";
const aramidCase = "https://i.pinimg.com/1200x/81/da/75/81da75891cc81951d8bb07553fdae8a0.jpg";
const leatherCase = "https://i.pinimg.com/1200x/47/3a/22/473a2298390f4c994104b5ead6835885.jpg";
const shockproofCase = "https://i.pinimg.com/1200x/9f/51/20/9f5120c406d15a19b574c3b54b73d738.jpg";
const clearAppleCase = "https://i.pinimg.com/1200x/2f/00/2c/2f002c723ddd2f5538d0808206e943b4.jpg";
const ruggedCase = "https://i.pinimg.com/1200x/58/e6/c3/58e6c36b01d8575a15b99ba8f1d19531.jpg";
const siliconCase = "https://i.pinimg.com/736x/1a/47/38/1a4738d7e2ed83f98e823bf22b7a2503.jpg";
const ipadCase = "https://i.pinimg.com/736x/f7/8c/86/f78c86d61d7404a1a7b355be7993b033.jpg";
const galaxyCase = "https://i.pinimg.com/1200x/3e/4a/69/3e4a695e6ef00ec28a70eb7553a1ac84.jpg";

const filterTabs = ["All Cases", "Clear Cases", "Rugged Armor", "Leather Wraps", "Aramid Fiber", "MagSafe Compatible"];

const caseTypes = [
  { name: "Slim Cases", count: 98, checked: true },
  { name: "Rugged / Armor", count: 64 },
  { name: "Leather Wallet", count: 43 },
  { name: "Clear / Transparent", count: 57 },
  { name: "Folio / Flip", count: 31 },
];

const products = [
  { id: 1, title: "iPhone 15 Pro – Clear Grip Case", price: "₹1,599", img: clearTripCase, rating: 4.8, reviews: 924, tag: "BESTSELLER" },
  { id: 2, title: "iPhone 14 Pro – Aramid Fiber Case", price: "₹3,299", img: aramidCase, rating: 4.7, reviews: 431, tag: "NEW" },
  { id: 3, title: "Everyday Silicone Case", price: "₹999", img: siliconCase, rating: 4.6, reviews: 212, tag: "NEW" },
  { id: 4, title: "iPad Air 5 – Shockproof Bumper", price: "₹2,899", img: shockproofCase, rating: 4.4, reviews: 186, tag: null },
  { id: 5, title: "iPhone 15 – Leather Wallet Case", price: "₹2,899", img: leatherCase, rating: 4.5, reviews: 98, tag: null },
  { id: 6, title: "iPhone 13 – Everyday Slim Case", price: "₹1,299", img: clearAppleCase, rating: 4.6, reviews: 617, tag: null },
  { id: 7, title: "iPad Pro 12.9″ – Smart Folio Case", price: "₹4,999", img: ipadCase, rating: 4.7, reviews: 204, tag: null },
  { id: 8, title: "Galaxy S24 Ultra – Defender Series", price: "₹3,499", img: ruggedCase, rating: 4.9, reviews: 307, tag: "HOT" },
  { id: 9, title: "iPhone 15 Plus – MagSafe Silicone", price: "₹2,199", img: siliconCase, rating: 4.5, reviews: 143, tag: null },
];

function Stars({ reviews }) {
  return (
    <div className="cs-stars-row">
      <span className="cs-stars">★★★★★</span>
      <span className="cs-rating-count">({reviews})</span>
    </div>
  );
}

function ProductCard({ p, onAddToCart }) {
  return (
    <div className="cs-card">
      <div className="cs-card-media">
        {p.tag && (
          <span className={`cs-tag ${p.tag === "HOT" ? "cs-tag-hot" : p.tag === "NEW" ? "cs-tag-new" : ""}`}>
            {p.tag}
          </span>
        )}
        <img src={p.img} alt={p.title} loading="lazy" />
      </div>
      <div className="cs-card-body">
        <Stars reviews={p.reviews} />
        <h3>{p.title}</h3>
        <div className="cs-card-price">{p.price}</div>
        <button className="cs-add-btn" onClick={() => onAddToCart(p)}><IoCartOutline /> Add to Cart</button>
      </div>
    </div>
  );
}

import Header from "../../components/Header";

export default function Cases() {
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
    } else if (lower.includes("iphone 15 plus")) {
      brand = "Apple";
      model = "iPhone 15 Plus";
    } else if (lower.includes("iphone 15")) {
      brand = "Apple";
      model = "iPhone 15";
    } else if (lower.includes("iphone 13")) {
      brand = "Apple";
      model = "iPhone 13";
    } else if (lower.includes("galaxy s24 ultra") || lower.includes("s24")) {
      brand = "Samsung";
      model = "Galaxy S24 Ultra";
    } else if (lower.includes("ipad pro")) {
      brand = "Apple";
      model = "iPad Pro 12.9″";
    } else if (lower.includes("ipad air")) {
      brand = "Apple";
      model = "iPad Air 5";
    }

    addToCart(p, 1, {
      brand,
      model,
      type: "case"
    });

    setToastMessage(`Added ${p.title} (${brand} ${model}) to cart!`);
    setTimeout(() => setToastMessage(""), 3000);
  };

  return (
    <div className="cs">
      <Header />

      {toastMessage && (
        <div className="cs-toast">
          <IoCheckmarkCircle className="cs-toast-icon" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Shared Page Content Container */}
      <div className="shared-container">
        {/* Hero */}
        <section className="cs-hero">
          <div className="cs-hero-left">
          <div className="cs-hero-badge">CERTIFIED PROTECTION</div>
          <h1>Armor Up.<br />Stay Sleek.</h1>
          <p>Explore our definitive collection of impact-resistant cases. From minimalist aramid fiber to heavy-duty military drop protection, we have your device covered.</p>
          <div className="cs-hero-btns">
            <button className="cs-hero-primary">Shop All →</button>
            <span className="cs-hero-rating">★ 4.8 Average Rating</span>
          </div>
        </div>
        <div className="cs-hero-right">
          <div className="cs-hero-right-bg" style={{ backgroundImage: `url(${caseHeroImg})` }} />
          <div className="cs-hero-new-arrival">
            <span className="cs-new-arrival-tag">NEW ARRIVAL</span>
            <div className="cs-new-arrival-title">Carbon Series</div>
            <div className="cs-new-arrival-sub">Discover Collection</div>
          </div>
        </div>
      </section>

      {/* Filter tabs */}
      <div className="cs-filter-row">
        <div className="cs-filter-tabs">
          {filterTabs.map((tab, i) => (
            <button key={tab} className={`cs-filter-tab ${i === 0 ? "cs-filter-tab-active" : ""}`}>{tab}</button>
          ))}
        </div>
        <button className="cs-more-filters"><IoOptions /> More Filters</button>
      </div>

      {/* Main layout */}
      <div className="cs-layout">
        {/* Sidebar */}
        <aside className="cs-sidebar">
          <div className="cs-filter-group">
            <div className="cs-filter-head">
              <h4>Case Type</h4>
              <IoChevronUp className="cs-caret" />
            </div>
            <div className="cs-filter-list">
              {caseTypes.map((c) => (
                <div className="cs-filter-item" key={c.name}>
                  <label>
                    <input type="checkbox" defaultChecked={c.checked} />
                    {c.name}
                  </label>
                  <span className="cs-filter-count">{c.count}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="cs-filter-group">
            <div className="cs-filter-head">
              <h4>Material</h4>
              <IoChevronUp className="cs-caret" />
            </div>
            <div className="cs-chip-group">
              {["Silicone", "Aramid", "Leather", "Polycarbonate", "TPU"].map((m, i) => (
                <button key={m} className={`cs-chip ${i === 0 ? "cs-chip-active" : ""}`}>{m}</button>
              ))}
            </div>
          </div>

          <div className="cs-filter-group">
            <div className="cs-filter-head">
              <h4>Compatibility</h4>
              <IoChevronUp className="cs-caret" />
            </div>
            <div className="cs-chip-group">
              {["iPhone 15", "iPhone 14", "Galaxy S24", "Pixel 8", "iPad Pro"].map((m) => (
                <button key={m} className="cs-chip">{m}</button>
              ))}
            </div>
          </div>
        </aside>

        {/* Content */}
        <main className="cs-content">
          <div className="cs-toolbar">
            <div className="cs-toolbar-info">Find Your Fit</div>
            <div className="cs-sort">
              <span>Sort by:</span>
              <select defaultValue="popularity">
                <option value="popularity">Popularity</option>
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Product grid */}
          <div className="cs-grid">
            {products.map((p) => <ProductCard key={p.id} p={p} onAddToCart={handleAddToCart} />)}
          </div>

          <div className="cs-load">
            <button className="cs-load-btn">Load More Cases</button>
          </div>
        </main>
      </div>
      </div>

      {/* Footer */}
      <footer className="cs-footer">
        <div className="shared-container cs-footer-inner">
          <div className="cs-footer-brand">
            <img src="/src/assets/logo.png" alt="IM Logo" className="cs-logo-img" style={{ height: '40px', marginBottom: '16px' }} />
            <p>Premium tech customization and protection. Designed with precision, built for aesthetics.</p>
            <div className="cs-socials">
              <a href="#">𝕏</a>
              <a href="#">ⓘ</a>
              <a href="#">▶</a>
            </div>
          </div>
          <div className="cs-footer-col">
            <h5>Shop</h5>
            <a href="/skins">All Skins</a>
            <a href="/cases">All Cases</a>
            <a href="/stickers">All Stickers</a>
            <a href="/#customize">Customize</a>
            <a href="/#track">Track Order</a>
          </div>
          <div className="cs-footer-col">
            <h5>Support</h5>
            <a href="#">Help Center</a>
            <a href="#">Track Order</a>
            <a href="#">Returns</a>
            <a href="#">Installation Guides</a>
            <a href="#">Contact Us</a>
          </div>
          <div className="cs-footer-col">
            <h5>Company</h5>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
        <div className="shared-container cs-footer-bottom">
          <span>© 2024 GadgetWrap. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
