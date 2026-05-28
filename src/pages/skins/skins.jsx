import { IoSearch, IoPersonCircle, IoCart, IoChevronUp, IoChevronDown, IoStar, IoCartOutline } from "react-icons/io5";
import "./skins.css";

// Hero / promo / product imagery (reusing the same Pinterest CDN as HomePage)
const heroImg = "https://i.pinimg.com/736x/a4/9f/1c/a49f1c682f842257e1b85b42167a7894.jpg";

const seafoamSkin = "https://i.pinimg.com/736x/1a/47/38/1a4738d7e2ed83f98e823bf22b7a2503.jpg";
const matteBlack  = "https://i.pinimg.com/1200x/dc/03/02/dc0302337dcc48b8b95f08bc00d0e9e0.jpg";
const coralMatte  = "https://i.pinimg.com/736x/ff/ff/55/ffff55b0d4bcb546c3a7402949af3f90.jpg";
const carbonFiber = "https://i.pinimg.com/1200x/81/da/75/81da75891cc81951d8bb07553fdae8a0.jpg";
const mahoganyWood= "https://i.pinimg.com/1200x/47/3a/22/473a2298390f4c994104b5ead6835885.jpg";
const concrete    = "https://i.pinimg.com/1200x/9f/51/20/9f5120c406d15a19b574c3b54b73d738.jpg";
const honeycomb   = "https://i.pinimg.com/736x/f7/8c/86/f78c86d61d7404a1a7b355be7993b033.jpg";
const clearMatte  = "https://i.pinimg.com/1200x/2f/00/2c/2f002c723ddd2f5538d0808206e943b4.jpg";
const titanium    = "https://i.pinimg.com/1200x/58/e6/c3/58e6c36b01d8575a15b99ba8f1d19531.jpg";

const deviceTypes = [
  { name: "Smartphones", count: 124, checked: true },
  { name: "Laptops", count: 86 },
  { name: "Tablets", count: 42 },
  { name: "Gaming Consoles", count: 31 },
  { name: "Wearables", count: 18 },
];

const materials = ["Matte", "Carbon Fiber", "Leather", "Wood", "Holographic", "Metallic"];

const colors = [
  "#0b0b0b", "#e9e9e9", "#2b6fff", "#e53935", "#22c55e", "#f4d03f",
  "#9c27b0", "#fb8c00",
];

const productsTop = [
  { id: 1, title: "iPhone 15 Pro - Seafoam Green Skin", price: "₹1,499", img: seafoamSkin, rating: 4.6, reviews: 712, tag: "NEW" },
  { id: 2, title: "Galaxy S24 Ultra - Matte Black Skin", price: "₹1,599", img: matteBlack, rating: 4.7, reviews: 1342 },
  { id: 3, title: "Pixel 8 Pro - Coral Matte Skin",     price: "₹1,299", img: coralMatte, rating: 4.5, reviews: 88 },
];

const productsMid = [
  { id: 4, title: "iPhone 14 - Carbon Fiber Skin",       price: "₹1,299", img: carbonFiber, rating: 4.4, reviews: 439 },
  { id: 5, title: "Galaxy Z Fold 5 - Mahogany Wood",     price: "₹1,899", img: mahoganyWood, rating: 4.3, reviews: 106 },
  { id: 6, title: "OnePlus 12 - Concrete Texture",       price: "₹1,399", img: concrete, rating: 4.5, reviews: 87, tag: "HOT" },
];

const productsBot = [
  { id: 7, title: "iPhone 13 - Honeycomb Pattern",       price: "₹1,199", img: honeycomb, rating: 4.6, reviews: 215 },
  { id: 8, title: "Nothing Phone (2) - Clear Matte",     price: "₹1,299", img: clearMatte, rating: 4.4, reviews: 178 },
  { id: 9, title: "Xiaomi 14 - Brushed Titanium",        price: "₹1,499", img: titanium, rating: 4.5, reviews: 64 },
];

function Stars({ rating, reviews }) {
  return (
    <div className="sk-stars-row">
      <span className="sk-stars">★★★★★</span>
      <span className="sk-rating-count">({reviews})</span>
    </div>
  );
}

function ProductCard({ p }) {
  return (
    <div className="sk-card">
      <div className="sk-card-media">
        {p.tag && (
          <span className={`sk-tag ${p.tag === "HOT" ? "sk-tag-hot" : ""}`}>
            {p.tag}
          </span>
        )}
        <img src={p.img} alt={p.title} loading="lazy" />
      </div>
      <div className="sk-card-body">
        <Stars rating={p.rating} reviews={p.reviews} />
        <h3>{p.title}</h3>
        <div className="sk-card-price">{p.price}</div>
        <button className="sk-add-btn">
          <IoCartOutline /> Add to Cart
        </button>
      </div>
    </div>
  );
}

export default function SkinsPage() {
  return (
    <div className="sk">
      {/* Header */}
      <header className="sk-header">
        <div className="sk-header-inner">
          <a className="sk-logo" href="/">
            <div className="sk-logo-fallback">iM</div>
          </a>
          <nav className="sk-nav">
            <a href="/">Home</a>
            <a href="/skins" className="sk-nav-active">Skins</a>
            <a href="#cases">Cases</a>
            <a href="#stickers">Stickers</a>
            <a href="#posters">Posters</a>
            <a href="#customize">Customize</a>
            <a href="#track">Track Order</a>
          </nav>
          <div className="sk-header-actions">
            <button className="sk-action-btn">
              <IoSearch className="sk-action-icon" />
              <span>Search</span>
            </button>
            <button className="sk-action-btn">
              <IoPersonCircle className="sk-action-icon" />
              <span>Sign In</span>
            </button>
            <button className="sk-action-btn sk-cart-btn">
              <IoCart className="sk-action-icon" />
              <span className="sk-cart-badge">0</span>
              <span>Cart</span>
            </button>
          </div>
        </div>
      </header>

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
            <div className="sk-filter-head">
              <h4>Device Type</h4>
              <IoChevronUp className="sk-caret" />
            </div>
            <div className="sk-filter-list">
              {deviceTypes.map((d) => (
                <div className="sk-filter-item" key={d.name}>
                  <label>
                    <input type="checkbox" defaultChecked={d.checked} />
                    {d.name}
                  </label>
                  <span className="sk-filter-count">{d.count}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="sk-filter-group">
            <div className="sk-filter-head">
              <h4>Materials</h4>
              <IoChevronUp className="sk-caret" />
            </div>
            <div className="sk-chip-group">
              {materials.map((m, i) => (
                <button
                  key={m}
                  className={`sk-chip ${i === 0 ? "sk-chip-active" : ""}`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="sk-filter-group">
            <div className="sk-filter-head">
              <h4>Colors</h4>
              <IoChevronUp className="sk-caret" />
            </div>
            <div className="sk-color-grid">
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
              Showing <strong>124</strong> skins for Smartphones
            </div>
            <div className="sk-sort">
              <span>Sort by:</span>
              <select defaultValue="bestselling">
                <option value="bestselling">Bestselling</option>
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="sk-grid">
            {productsTop.map((p) => <ProductCard p={p} key={p.id} />)}

            {/* Cyber Void promo banner */}
            <div className="sk-promo">
              <div className="sk-promo-text">
                <div className="sk-promo-eyebrow">ARTIST COLLABORATION</div>
                <h3>The Cyber Void</h3>
                <p>Limited edition holographic finishes designed by digital artist Vexx.</p>
              </div>
              <button className="sk-promo-btn">Explore Collection</button>
            </div>

            {productsMid.map((p) => <ProductCard p={p} key={p.id} />)}
            {productsBot.map((p) => <ProductCard p={p} key={p.id} />)}
          </div>

          <div className="sk-load">
            <button className="sk-load-btn">Load More Skins</button>
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="sk-footer">
        <div className="sk-container sk-footer-inner">
          <div className="sk-footer-brand">
            <div className="sk-logo-fallback">iM</div>
            <p>Premium tech customization and protection. Designed with precision, built for aesthetics.</p>
            <div className="sk-socials">
              <a href="#">𝕏</a>
              <a href="#">ⓘ</a>
              <a href="#">▶</a>
            </div>
          </div>
          <div className="sk-footer-col">
            <h5>Shop</h5>
            <a href="#">All Skins</a>
            <a href="#">All Cases</a>
            <a href="#">Screen Protectors</a>
            <a href="#">Accessories</a>
            <a href="#">Gift Cards</a>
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
        <div className="sk-container sk-footer-bottom">
          <span>© 2026 GadgetWrap. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
