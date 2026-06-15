import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { IoSearch, IoPersonCircle, IoCart, IoChevronUp, IoCartOutline, IoCloudUpload, IoCheckmarkCircle } from "react-icons/io5";
import { useCart } from "../../context/CartContext";
import "./stickers.css";

/* ── Images ── */
const devSticker     = "https://i.pinimg.com/1200x/81/da/75/81da75891cc81951d8bb07553fdae8a0.jpg";
const retroSticker   = "https://i.pinimg.com/736x/f7/8c/86/f78c86d61d7404a1a7b355be7993b033.jpg";
const typoSticker    = "https://i.pinimg.com/1200x/58/e6/c3/58e6c36b01d8575a15b99ba8f1d19531.jpg";
const holoSticker    = "https://i.pinimg.com/736x/1a/47/38/1a4738d7e2ed83f98e823bf22b7a2503.jpg";
const gitSticker     = "https://i.pinimg.com/1200x/9f/51/20/9f5120c406d15a19b574c3b54b73d738.jpg";
const pixelSticker   = "https://i.pinimg.com/1200x/47/3a/22/473a2298390f4c994104b5ead6835885.jpg";
const startupSticker = "https://i.pinimg.com/1200x/dc/03/02/dc0302337dcc48b8b95f08bc00d0e9e0.jpg";
const synthSticker   = "https://i.pinimg.com/736x/ff/ff/55/ffff55b0d4bcb546c3a7402949af3f90.jpg";
const vaporSticker   = "https://i.pinimg.com/1200x/2f/00/2c/2f002c723ddd2f5538d0808206e943b4.jpg";

const categories = [
  { name: "Developer & Tech", count: 405, checked: true },
  { name: "Retro Gaming",     count: 215 },
  { name: "Minimalist Typography", count: 88 },
  { name: "Space & Sci-Fi",  count: 132 },
  { name: "Anime & Pop Culture", count: 290 },
];

const products = [
  { id: 1,  name: "Developer Sticker Pack (50pcs)", price: 499, reviews: 405, img: devSticker,     tag: "BESTSELLER" },
  { id: 2,  name: "Retro Gaming Sticker Set",       price: 399, reviews: 215, img: retroSticker },
  { id: 3,  name: "Minimalist Typography Stickers", price: 599, reviews: 88,  img: typoSticker },
  { id: 4,  name: "Holographic Space Pack",         price: 699, reviews: 132, img: holoSticker,    tag: "HOLO" },
  { id: 5,  name: "Git Commands Cheat Sheet",       price: 299, reviews: 540, img: gitSticker },
  { id: 6,  name: "Pixel Art Hardware Set",         price: 349, reviews: 167, img: pixelSticker },
  { id: 7,  name: "Startup Logo Megapack",          price: 899, reviews: 820, img: startupSticker },
  { id: 8,  name: "Vintage Synth Keys (Matte)",     price: 199, reviews: 45,  img: synthSticker },
  { id: 9,  name: "Vaporwave Aesthetics Pack",      price: 449, reviews: 194, img: vaporSticker },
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
          <span className={`sp-tag ${p.tag === "HOLO" ? "sp-tag-holo" : "sp-tag-best"}`}>
            {p.tag}
          </span>
        )}
        <img src={p.img} alt={p.name} loading="lazy" />
      </div>
      <div className="sp-card-body">
        <Stars reviews={p.reviews} />
        <h3>{p.name}</h3>
        <div className="sp-price">₹{p.price}</div>
        <button className="sp-add-btn" onClick={() => onAddToCart(p)}><IoCartOutline /> Add to Cart</button>
      </div>
    </div>
  );
}

import Header from "../../components/Header";

export default function Stickers() {
  const { addToCart } = useCart();
  const location = useLocation();
  const searchQuery = new URLSearchParams(location.search).get("search") || "";
  const [toastMessage, setToastMessage] = useState("");
  
  const filteredProducts = products.filter((p) => {
    return !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const handleAddToCart = (p) => {
    const added = addToCart({ ...p, title: p.name }, 1, {
      type: "sticker",
      packSize: p.name.includes("50") ? "50pcs" : "Standard",
      brand: "Sticker Pack",
      model: p.name
    });
    if (!added) return;

    setToastMessage(`Added ${p.name} to cart!`);
    setTimeout(() => setToastMessage(""), 3000);
  };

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
          <div className="sp-hero-card">
          <h1>STICK IT<br />TO 'EM.</h1>
          <p>Express yourself with premium die-cut vinyls. Waterproof, scratch-resistant, and endlessly customizable.</p>
        </div>
      </section>

      {/* Main layout */}
      <div className="sp-layout">
        {/* Sidebar */}
        <aside className="sp-sidebar">
          <div className="sp-filter-group">
            <div className="sp-filter-head">
              <h4>Categories</h4>
              <IoChevronUp className="sp-caret" />
            </div>
            <div className="sp-filter-list">
              {categories.map((c) => (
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
              <h4>Finish</h4>
              <IoChevronUp className="sp-caret" />
            </div>
            <div className="sp-chip-group">
              {["Matte", "Glossy", "Holographic", "Clear / Transparent"].map((m, i) => (
                <button key={m} className={`sp-chip ${i === 0 ? "sp-chip-active" : ""}`}>{m}</button>
              ))}
            </div>
          </div>

          <div className="sp-filter-group">
            <div className="sp-filter-head">
              <h4>Pack Size</h4>
              <IoChevronUp className="sp-caret" />
            </div>
            <div className="sp-chip-group">
              {["Singles", "Packs (10+)", "Mega Packs (50+)"].map((m, i) => (
                <button key={m} className={`sp-chip ${i === 1 ? "sp-chip-active" : ""}`}>{m}</button>
              ))}
            </div>
          </div>
        </aside>

        {/* Content */}
        <main className="sp-content">
          <div className="sp-toolbar">
            <div className="sp-toolbar-info">
              {searchQuery ? (
                <>Showing results for "<strong>{searchQuery}</strong>" ({filteredProducts.length} stickers)</>
              ) : (
                <>Showing <strong>{filteredProducts.length}</strong> Stickers</>
              )}
            </div>
            <div className="sp-sort">
              <span>Sort by:</span>
              <select defaultValue="popularity">
                <option value="popularity">Popularity</option>
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="sp-no-results" style={{ padding: '48px 0', textAlign: 'center', background: '#f8f9fa', borderRadius: '16px', border: '1px solid #e7e7ea', width: '100%', gridColumn: '1 / -1', marginBottom: '32px' }}>
              <h3 style={{ fontSize: '20px', marginBottom: '8px', fontWeight: '700', color: '#0c0d10' }}>No stickers found</h3>
              <p style={{ color: '#6b7280', fontSize: '14px' }}>Try searching for a different keyword or pattern.</p>
            </div>
          ) : (
            <div className="sp-grid">
              {filteredProducts.slice(0, 3).map((p) => <ProductCard key={p.id} p={p} onAddToCart={handleAddToCart} />)}

              {!searchQuery && (
                <div className="sp-banner">
                  <div className="sp-banner-text">
                    <span className="sp-banner-eyebrow">CUSTOM CREATOR</span>
                    <h3>Print Your Own Art.</h3>
                    <p>Upload your designs and we'll turn them into premium die-cut stickers.</p>
                  </div>
                  <button className="sp-upload-btn">
                    <IoCloudUpload /> Upload Design
                  </button>
                </div>
              )}

              {filteredProducts.slice(3).map((p) => <ProductCard key={p.id} p={p} onAddToCart={handleAddToCart} />)}
            </div>
          )}

          <div className="sp-load">
            <button className="sp-load-btn">Load More Stickers</button>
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
            <a href="/stickers">All Stickers</a>
            <a href="/#customize">Customize</a>
            <a href="/#track">Track Order</a>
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
          <span>© 2026 GadgetWrap. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
