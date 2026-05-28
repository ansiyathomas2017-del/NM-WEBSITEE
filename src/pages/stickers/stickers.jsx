import "./stickers.css";

const logo = "/src/assets/logo.png";

const categories = [
  { name: "Developer & Tech", count: 405, checked: true },
  { name: "Retro Gaming", count: 215 },
  { name: "Minimalist Typography", count: 88 },
  { name: "Space & Sci-Fi", count: 132 },
  { name: "Anime & Pop Culture", count: 290 },
];

const products = [
  { name: "Developer Sticker Pack (50pcs)", price: 499, reviews: 405, tag: "BESTSELLER" },
  { name: "Retro Gaming Sticker Set", price: 399, reviews: 215 },
  { name: "Minimalist Typography Stickers", price: 599, reviews: 88 },
  { name: "Holographic Space Pack", price: 699, reviews: 132, tag: "HOLO" },
  { name: "Git Commands Cheat Sheet", price: 299, reviews: 540 },
  { name: "Pixel Art Hardware Set", price: 349, reviews: 167 },
  { name: "Startup Logo Megapack", price: 899, reviews: 820 },
  { name: "Vintage Synth Keys (Matte)", price: 199, reviews: 45 },
  { name: "Vaporwave Aesthetics Pack", price: 449, reviews: 194 },
];

function Stars({ reviews }) {
  return (
    <div className="sp-stars">
      ★★★★☆ <span className="reviews">({reviews})</span>
    </div>
  );
}

function ProductCard({ p }){
  return (
    <div className="sp-card">
      <div className="sp-card-img">
        {p.tag && (
          <span className={`sp-tag ${p.tag === "HOLO" ? "holo" : "bestseller"}`}>
            {p.tag}
          </span>
        )}
        Product Image
      </div>
      <div className="sp-card-body">
        <Stars reviews={p.reviews} />
        <h4>{p.name}</h4>
        <div className="sp-price">₹{p.price}</div>
        <button className="sp-add-btn">🛒 Add to Cart</button>
      </div>
    </div>
  );
}

export default function Stickers() {
  return (
    <div className="sticker-page">
      {/* Header */}
      <header className="sp-header">
        <img src={logo} alt="Logo" className="sp-logo-img" />
        <nav className="sp-nav">
          <a href="#">Home</a>
          <a href="#">Skins</a>
          <a href="#">Cases</a>
          <a href="#" className="active">Stickers</a>
          <a href="#">Posters</a>
          <a href="#">Customize</a>
          <a href="#">Track Order</a>
        </nav>
        <div className="sp-actions">
          <div className="sp-action"><span className="icon">🔍</span>Search</div>
          <div className="sp-action"><span className="icon">👤</span>Sign In</div>
          <div className="sp-action">
            <span className="icon">🛒</span>Cart
            <span className="sp-badge">0</span>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="sp-hero">
        <div className="sp-hero-card">
          <h1>STICK IT<br />TO 'EM.</h1>
          <p>Express yourself with premium die-cut vinyls. Waterproof, scratch-resistant, and endlessly customizable.</p>
        </div>
      </section>

      {/* Main */}
      <main className="sp-main">
        {/* Sidebar */}
        <aside className="sp-sidebar">
          <h3>Categories <span>⌄</span></h3>
          <ul className="sp-cat-list">
            {categories.map((c) => (
              <li key={c.name}>
                <label>
                  <input type="checkbox" defaultChecked={c.checked} />
                  {c.name}
                </label>
                <span className="count">{c.count}</span>
              </li>
            ))}
          </ul>

          <h3>Finish <span>⌄</span></h3>
          <div className="sp-chips">
            <span className="sp-chip active">Matte</span>
            <span className="sp-chip">Glossy</span>
            <span className="sp-chip">Holographic</span>
            <span className="sp-chip">Clear / Transparent</span>
          </div>

          <h3>Pack Size <span>⌄</span></h3>
          <div className="sp-chips">
            <span className="sp-chip">Singles</span>
            <span className="sp-chip active">Packs (10+)</span>
            <span className="sp-chip">Mega Packs (50+)</span>
          </div>
        </aside>

        {/* Content */}
        <section>
          <div className="sp-content-head">
            <span>Showing <b>405</b> Developer & Tech Stickers</span>
            <div className="sp-sort">
              Sort by: <select><option>Popularity</option><option>Price</option></select>
            </div>
          </div>

          <div className="sp-grid">
            {products.slice(0, 3).map((p) => <ProductCard key={p.name} p={p} />)}

            <div className="sp-banner">
              <div className="sp-banner-text">
                <small>CUSTOM CREATOR</small>
                <h3>Print Your Own Art.</h3>
                <p>Upload your designs and we'll turn them into premium die-cut stickers.</p>
              </div>
              <div className="sp-banner-right">
                <button className="sp-upload-btn">⬆ Upload Design</button>
              </div>
            </div>

            {products.slice(3).map((p) => <ProductCard key={p.name} p={p} />)}
          </div>

          <button className="sp-load-more">Load More Stickers</button>
        </section>
      </main>

      {/* Footer */}
      <footer className="sp-footer">
        <div className="sp-footer-brand">
          <img src={logo} alt="Logo" className="sp-logo-img" />
          <p>Premium tech customization and protection.<br />Designed with precision, built for aesthetics.</p>
          <div className="sp-socials">
            <span>🐦</span><span>📷</span><span>▶</span>
          </div>
        </div>
        <div>
          <h5>Shop</h5>
          <ul>
            <li><a href="#">All Skins</a></li>
            <li><a href="#">All Cases</a></li>
            <li><a href="#">Screen Protectors</a></li>
            <li><a href="#">Accessories</a></li>
            <li><a href="#">Gift Cards</a></li>
          </ul>
        </div>
        <div>
          <h5>Support</h5>
          <ul>
            <li><a href="#">Help Center</a></li>
            <li><a href="#">Track Order</a></li>
            <li><a href="#">Returns</a></li>
            <li><a href="#">Installation Guides</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
        </div>
        <div>
          <h5>Company</h5>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
          </ul>
        </div>
        <div className="sp-copyright">© 2024 GadgetWrap. All rights reserved.</div>
      </footer>
    </div>
  );
}