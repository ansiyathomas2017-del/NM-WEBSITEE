import React, { useState } from "react";
import { Link } from "react-router-dom";
import { IoSearch, IoPersonCircle, IoCart, IoChevronUp, IoChevronDown, IoStar, IoCartOutline, IoCheckmarkCircle } from "react-icons/io5";
import { useCart } from "../../context/CartContext";
import "./skins.css";

// Hero / promo / product imagery (reusing the same Pinterest CDN as HomePage)
const heroImg = "https://i.pinimg.com/736x/a4/9f/1c/a49f1c682f842257e1b85b42167a7894.jpg";

const seafoamSkin = "https://i.pinimg.com/736x/1a/47/38/1a4738d7e2ed83f98e823bf22b7a2503.jpg";
const matteBlack = "https://i.pinimg.com/1200x/dc/03/02/dc0302337dcc48b8b95f08bc00d0e9e0.jpg";
const coralMatte = "https://i.pinimg.com/736x/ff/ff/55/ffff55b0d4bcb546c3a7402949af3f90.jpg";
const carbonFiber = "https://i.pinimg.com/1200x/81/da/75/81da75891cc81951d8bb07553fdae8a0.jpg";
const mahoganyWood = "https://i.pinimg.com/1200x/47/3a/22/473a2298390f4c994104b5ead6835885.jpg";
const concrete = "https://i.pinimg.com/1200x/9f/51/20/9f5120c406d15a19b574c3b54b73d738.jpg";
const honeycomb = "https://i.pinimg.com/736x/f7/8c/86/f78c86d61d7404a1a7b355be7993b033.jpg";
const clearMatte = "https://i.pinimg.com/1200x/2f/00/2c/2f002c723ddd2f5538d0808206e943b4.jpg";
const titanium = "https://i.pinimg.com/1200x/58/e6/c3/58e6c36b01d8575a15b99ba8f1d19531.jpg";

const deviceTypes = [
  { name: "Mobile", count: 124, checked: true },
  { name: "Laptop", count: 86 },
  { name: "Camera- Body & Lens", count: 42 },
  { name: "Gaming Console", count: 31 },
  { name: "GoPro", count: 24 },
  { name: "Buds", count: 18 },
  { name: "Car Keys", count: 15 },
  { name: "Chargers", count: 12 },
  { name: "Drone", count: 10 },
  { name: "Gimbal", count: 8 },
  { name: "Flash", count: 6 },
];

const materials = ["Transparent", "Plain", "Premium Matte", "Premium Embosed"];

const colors = [
  "#0b0b0b", "#e9e9e9", "#2b6fff", "#e53935", "#22c55e", "#f4d03f",
  "#9c27b0", "#fb8c00",
];

const allProducts = [
  { id: 1, title: "iPhone 15 Pro - Seafoam Green Skin", price: "₹1,499", img: seafoamSkin, rating: 4.6, reviews: 712, tag: "NEW", deviceType: "Mobile", material: "Premium Matte" },
  { id: 2, title: "Galaxy S24 Ultra - Matte Black Skin", price: "₹1,599", img: matteBlack, rating: 4.7, reviews: 1342, deviceType: "Mobile", material: "Premium Matte" },
  { id: 3, title: "Pixel 8 Pro - Coral Matte Skin", price: "₹1,299", img: coralMatte, rating: 4.5, reviews: 88, deviceType: "Mobile", material: "Premium Matte" },
  { id: 4, title: "MacBook Pro 16\" - Mahogany Wood Skin", price: "₹2,699", img: mahoganyWood, rating: 4.8, reviews: 312, deviceType: "Laptop", material: "Premium Embosed" },
  { id: 5, title: "Sony A7IV - Brushed Titanium Skin", price: "₹1,899", img: titanium, rating: 4.7, reviews: 154, deviceType: "Camera- Body & Lens", material: "Premium Matte" },
  { id: 6, title: "PS5 - Cyberpunk Crimson Skin", price: "₹2,499", img: coralMatte, rating: 4.9, reviews: 420, deviceType: "Gaming Console", material: "Premium Embosed" },
  { id: 7, title: "GoPro Hero 12 - Stealth Black Skin", price: "₹999", img: matteBlack, rating: 4.4, reviews: 68, deviceType: "GoPro", material: "Plain" },
  { id: 8, title: "AirPods Pro 2 - Clear Matte Skin", price: "₹799", img: clearMatte, rating: 4.6, reviews: 198, deviceType: "Buds", material: "Transparent" },
  { id: 9, title: "Tesla Model Y - Carbon Key Skin", price: "₹699", img: carbonFiber, rating: 4.5, reviews: 74, deviceType: "Car Keys", material: "Premium Embosed" },
  { id: 10, title: "Anker 65W Charger - Retro Skin", price: "₹599", img: honeycomb, rating: 4.3, reviews: 52, deviceType: "Chargers", material: "Plain" },
  { id: 11, title: "DJI Mini 4 Pro - Sunset Skin", price: "₹1,999", img: coralMatte, rating: 4.7, reviews: 89, deviceType: "Drone", material: "Premium Matte" },
  { id: 12, title: "DJI Osmo Mobile 6 - Cement Skin", price: "₹1,199", img: concrete, rating: 4.5, reviews: 43, deviceType: "Gimbal", material: "Plain" },
  { id: 13, title: "Godox V1 Flash - Matte Black Skin", price: "₹899", img: matteBlack, rating: 4.2, reviews: 31, deviceType: "Flash", material: "Premium Matte" },
  { id: 14, title: "Nothing Phone (2) - Clear Skin", price: "₹1,299", img: clearMatte, rating: 4.6, reviews: 178, deviceType: "Mobile", material: "Transparent" },
  { id: 15, title: "MacBook Air M2 - Carbon Fiber Skin", price: "₹2,499", img: carbonFiber, rating: 4.7, reviews: 215, deviceType: "Laptop", material: "Premium Embosed" },
  { id: 16, title: "Nintendo Switch - Joycon Pastel Skin", price: "₹1,399", img: seafoamSkin, rating: 4.5, reviews: 124, deviceType: "Gaming Console", material: "Plain" },
  { id: 17, title: "Sony WF-1000XM5 - Clear Gold Skin", price: "₹899", img: clearMatte, rating: 4.4, reviews: 58, deviceType: "Buds", material: "Transparent" },
  { id: 18, title: "iPhone 14 - Honeycomb Pattern", price: "₹1,299", img: honeycomb, rating: 4.5, reviews: 289, deviceType: "Mobile", material: "Premium Embosed" },
];

function Stars({ rating, reviews }) {
  return (
    <div className="sk-stars-row">
      <span className="sk-stars">★★★★★</span>
      <span className="sk-rating-count">({reviews})</span>
    </div>
  );
}

function ProductCard({ p, onAddToCart }) {
  return (
    <div className="sk-card">
      <Link to={`/skins/${p.id}`} className="sk-card-link-wrapper" style={{ display: 'block', color: 'inherit', textDecoration: 'none' }}>
        <div className="sk-card-media">
          {p.tag && (
            <span className={`sk-tag ${p.tag === "HOT" ? "sk-tag-hot" : ""}`}>
              {p.tag}
            </span>
          )}
          <img src={p.img} alt={p.title} loading="lazy" />
        </div>
      </Link>
      <div className="sk-card-body">
        <Link to={`/skins/${p.id}`} style={{ display: 'block', color: 'inherit', textDecoration: 'none', marginBottom: '10px' }}>
          <Stars rating={p.rating} reviews={p.reviews} />
          <h3 style={{ margin: '6px 0' }}>{p.title}</h3>
          <div className="sk-card-price">{p.price}</div>
        </Link>
        <button className="sk-add-btn" onClick={(e) => { e.preventDefault(); e.stopPropagation(); onAddToCart(p); }}>
          <IoCartOutline /> Add to Cart
        </button>
      </div>
    </div>
  );
}

import Header from "../../components/Header";

export default function SkinsPage() {
  const { addToCart } = useCart();
  const [toastMessage, setToastMessage] = useState("");
  const [deviceTypeOpen, setDeviceTypeOpen] = useState(true);
  const [materialsOpen, setMaterialsOpen] = useState(true);
  const [colorsOpen, setColorsOpen] = useState(true);

  const handleAddToCart = (p) => {
    // Helper to extract brand and model from title
    const lower = p.title.toLowerCase();
    let brand = "Apple";
    let model = "iPhone 15 Pro";
    
    if (lower.includes("iphone")) {
      brand = "Apple";
      if (lower.includes("15 pro max")) model = "iPhone 15 Pro Max";
      else if (lower.includes("15 pro")) model = "iPhone 15 Pro";
      else if (lower.includes("15")) model = "iPhone 15";
      else if (lower.includes("14 pro max")) model = "iPhone 14 Pro Max";
      else if (lower.includes("14")) model = "iPhone 14";
      else if (lower.includes("13")) model = "iPhone 13";
    } else if (lower.includes("macbook")) {
      brand = "Apple";
      if (lower.includes("pro 16")) model = "MacBook Pro 16\"";
      else if (lower.includes("pro 14")) model = "MacBook Pro 14\"";
      else if (lower.includes("air m2")) model = "MacBook Air M2 (13-inch)";
    } else if (lower.includes("galaxy") || lower.includes("s24")) {
      brand = "Samsung";
      if (lower.includes("ultra")) model = "Galaxy S24 Ultra";
      else if (lower.includes("+")) model = "Galaxy S24+";
      else model = "Galaxy S24";
    } else if (lower.includes("pixel")) {
      brand = "Google";
      if (lower.includes("8 pro")) model = "Pixel 8 Pro";
      else if (lower.includes("8")) model = "Pixel 8";
      else if (lower.includes("7 pro")) model = "Pixel 7 Pro";
    } else if (lower.includes("sony")) {
      brand = "Sony";
      if (lower.includes("a7iv")) model = "Sony A7IV";
    } else if (lower.includes("ps5")) {
      brand = "Sony";
      model = "PlayStation 5 (Disc)";
    } else if (lower.includes("gopro")) {
      brand = "GoPro";
      model = "GoPro Hero 12 Black";
    } else if (lower.includes("airpods")) {
      brand = "Apple";
      model = "AirPods Pro 2";
    } else if (lower.includes("tesla")) {
      brand = "Tesla";
      model = "Model Y Keycard";
    } else if (lower.includes("anker")) {
      brand = "Anker";
      model = "Anker Prime 65W GaN";
    } else if (lower.includes("dji")) {
      brand = "DJI";
      if (lower.includes("mini 4")) model = "DJI Mini 4 Pro";
      else model = "DJI Osmo Mobile 6";
    } else if (lower.includes("godox")) {
      brand = "Godox";
      model = "Godox V1 Flash";
    } else if (lower.includes("nothing")) {
      brand = "Nothing";
      model = "Nothing Phone (2)";
    } else if (lower.includes("nintendo")) {
      brand = "Nintendo";
      model = "Nintendo Switch OLED";
    }

    addToCart(p, 1, {
      brand,
      model,
      coverage: "standard",
      type: "skin"
    });

    setToastMessage(`Added ${p.title} (${brand} ${model} - Standard) to cart!`);
    setTimeout(() => {
      setToastMessage("");
    }, 4000);
  };

  // States for selected filters
  const [selectedDevices, setSelectedDevices] = useState(["Mobile"]);
  const [selectedMaterials, setSelectedMaterials] = useState(["Transparent", "Premium Embosed"]);

  const handleDeviceToggle = (name) => {
    if (selectedDevices.includes(name)) {
      setSelectedDevices(selectedDevices.filter((d) => d !== name));
    } else {
      setSelectedDevices([...selectedDevices, name]);
    }
  };

  const handleMaterialToggle = (name) => {
    if (selectedMaterials.includes(name)) {
      setSelectedMaterials(selectedMaterials.filter((m) => m !== name));
    } else {
      setSelectedMaterials([...selectedMaterials, name]);
    }
  };

  const filteredProducts = allProducts.filter((p) => {
    const matchesDevice = selectedDevices.length === 0 || selectedDevices.includes(p.deviceType);
    const matchesMaterial = selectedMaterials.length === 0 || selectedMaterials.includes(p.material);
    return matchesDevice && matchesMaterial;
  });

  const [sortBy, setSortBy] = useState("bestselling");

  const parsePrice = (priceStr) => {
    return Number(priceStr.replace(/[^0-9]/g, ''));
  };

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-asc") {
      return parsePrice(a.price) - parsePrice(b.price);
    }
    if (sortBy === "price-desc") {
      return parsePrice(b.price) - parsePrice(a.price);
    }
    if (sortBy === "newest") {
      return b.id - a.id;
    }
    // bestselling
    return b.reviews - a.reviews;
  });

  return (
    <div className="sk">
      <Header />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="sk-toast">
          <IoCheckmarkCircle className="sk-toast-icon" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Shared Page Content Container */}
      <div className="shared-container">
        {/* Hero */}
        <section className="sk-hero">
          <div className="sk-hero-bg" style={{ backgroundImage: `url(${heroImg})` }} />
          <div className="sk-hero-overlay" />
          <div className="sk-hero-content">
            <span className="sk-hero-badge">PREMIUM 3M VINYL</span>
            <h1>Second<br />Skin.</h1>
            <p>Ultra-precise wraps engineered to alter your device's DNA. Flawless fit, zero bulk, infinite aesthetics.</p>
          </div>
        </section>

        {/* Layout */}
        <div className="sk-layout">
        {/* Sidebar Filters */}
        <aside className="sk-sidebar">
          <div className="sk-filter-group">
            <div className="sk-filter-head" onClick={() => setDeviceTypeOpen(!deviceTypeOpen)}>
              <h4>Device Type</h4>
              {deviceTypeOpen ? <IoChevronUp className="sk-caret" /> : <IoChevronDown className="sk-caret" />}
            </div>
            <div className={`sk-filter-list ${deviceTypeOpen ? "sk-filter-open" : "sk-filter-closed"}`}>
              {deviceTypes.map((d) => (
                <div className="sk-filter-item" key={d.name}>
                  <label>
                    <input 
                      type="checkbox" 
                      checked={selectedDevices.includes(d.name)}
                      onChange={() => handleDeviceToggle(d.name)}
                    />
                    {d.name}
                  </label>
                  <span className="sk-filter-count">{d.count}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="sk-filter-group">
            <div className="sk-filter-head" onClick={() => setMaterialsOpen(!materialsOpen)}>
              <h4>Materials</h4>
              {materialsOpen ? <IoChevronUp className="sk-caret" /> : <IoChevronDown className="sk-caret" />}
            </div>
            <div className={`sk-chip-group ${materialsOpen ? "sk-filter-open" : "sk-filter-closed"}`}>
              {materials.map((m) => {
                const isActive = selectedMaterials.includes(m);
                return (
                  <button
                    key={m}
                    className={`sk-chip ${isActive ? "sk-chip-active" : ""}`}
                    onClick={() => handleMaterialToggle(m)}
                  >
                    {m}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="sk-filter-group">
            <div className="sk-filter-head" onClick={() => setColorsOpen(!colorsOpen)}>
              <h4>Colors</h4>
              {colorsOpen ? <IoChevronUp className="sk-caret" /> : <IoChevronDown className="sk-caret" />}
            </div>
            <div className={`sk-color-grid ${colorsOpen ? "sk-filter-open" : "sk-filter-closed"}`}>
              {colors.map((c) => (
                <button
                  key={c}
                  className="sk-color"
                  style={{ background: c }}
                  aria-label={`Color ${c}`}
                />
              ))}
            </div>
          </div>
        </aside>

        {/* Content */}
        <main className="sk-content">
          <div className="sk-toolbar">
            <div className="sk-toolbar-info">
              Showing <strong>{sortedProducts.length}</strong> skins {selectedDevices.length === 1 ? `for ${selectedDevices[0]}` : ""}
            </div>
            <div className="sk-sort">
              <span>Sort by:</span>
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="bestselling">Bestselling</option>
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {sortedProducts.length === 0 ? (
            <div className="sk-no-results" style={{ padding: '48px 0', textAlign: 'center', gridColumn: '1 / -1', background: '#f8f9fa', borderRadius: '16px', border: '1px solid var(--line)', marginBottom: '32px' }}>
              <h3 style={{ fontSize: '20px', marginBottom: '8px', fontWeight: '700', color: 'var(--ink)' }}>No skins found</h3>
              <p style={{ color: 'var(--muted)', fontSize: '14px' }}>Try adjusting your device type or materials filters.</p>
              <button 
                className="sk-load-btn" 
                style={{ marginTop: '16px', padding: '10px 24px', fontSize: '13px', cursor: 'pointer' }}
                onClick={() => { setSelectedDevices([]); setSelectedMaterials([]); }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="sk-grid">
              {sortedProducts.map((p, idx) => (
                <React.Fragment key={p.id}>
                  {idx === 3 && (
                    <div className="sk-promo">
                      <div className="sk-promo-text">
                        <div className="sk-promo-eyebrow">ARTIST COLLABORATION</div>
                        <h3>The Cyber Void</h3>
                        <p>Limited edition holographic finishes designed by digital artist Vexx.</p>
                      </div>
                      <button className="sk-promo-btn">Explore Collection</button>
                    </div>
                  )}
                  <ProductCard p={p} onAddToCart={handleAddToCart} />
                </React.Fragment>
              ))}
              {sortedProducts.length < 4 && (
                <div className="sk-promo">
                  <div className="sk-promo-text">
                    <div className="sk-promo-eyebrow">ARTIST COLLABORATION</div>
                    <h3>The Cyber Void</h3>
                    <p>Limited edition holographic finishes designed by digital artist Vexx.</p>
                  </div>
                  <button className="sk-promo-btn">Explore Collection</button>
                </div>
              )}
            </div>
          )}

          <div className="sk-load">
            <button className="sk-load-btn">Load More Skins</button>
          </div>
        </main>
      </div>
      </div>

      {/* Footer */}
      <footer className="sk-footer">
        <div className="shared-container sk-footer-inner">
          <div className="sk-footer-brand">
            <img src="/src/assets/logo.png" alt="IM Logo" className="sk-logo-img" style={{ height: '40px', marginBottom: '16px' }} />
            <p>Premium tech customization and protection. Designed with precision, built for aesthetics.</p>
            <div className="sk-socials">
              <a href="#">𝕏</a>
              <a href="#">ⓘ</a>
              <a href="#">▶</a>
            </div>
          </div>
          <div className="sk-footer-col">
            <h5>Shop</h5>
            <a href="/skins">All Skins</a>
            <a href="/cases">All Cases</a>
            <a href="/stickers">All Stickers</a>
            <a href="/#customize">Customize</a>
            <a href="/#track">Track Order</a>
          </div>
          <div className="sk-footer-col">
            <h5>Support</h5>
            <a href="#">Help Center</a>
            <a href="#">Track Order</a>
            <a href="#">Returns</a>
            <a href="#">Installation Guides</a>
            <a href="#">Contact Us</a>
          </div>
          <div className="sk-footer-col">
            <h5>Company</h5>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
        <div className="shared-container sk-footer-bottom">
          <span>© 2026 GadgetWrap. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
