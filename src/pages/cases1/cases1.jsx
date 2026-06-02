import { IoSearch, IoPersonCircle, IoCart, IoChevronUp, IoCartOutline, IoOptions } from "react-icons/io5";
import "./cases1.css";

const caseHeroImg = "https://i.pinimg.com/1200x/3e/4a/69/3e4a695e6ef00ec28a70eb7553a1ac84.jpg";
const newArrivalImg = "https://i.pinimg.com/1200x/dc/03/02/dc0302337dcc48b8b95f08bc00d0e9e0.jpg";

const clearTripCase = "https://i.pinimg.com/1200x/3e/4a/69/3e4a695e6ef00ec28a70eb7553a1ac84.jpg";
const aramidCase = "https://i.pinimg.com/1200x/81/da/75/81da75891cc81951d8bb07553fdae8a0.jpg";
const leatherCase = "https://i.pinimg.com/1200x/47/3a/22/473a2298390f4c994104b5ead6835885.jpg";
const shockproofCase = "https://i.pinimg.com/1200x/9f/51/20/9f5120c406d15a19b574c3b54b73d738.jpg";
const clearAppleCase = "https://i.pinimg.com/1200x/2f/00/2c/2f002c723ddd2f5538d0808206e943b4.jpg";
const ruggedCase = "https://i.pinimg.com/1200x/58/e6/c3/58e6c36b01d8575a15b99ba8f1d19531.jpg";
const siliconCase = "https://i.pinimg.com/736x/1a/47/38/1a4738d7e2ed83f98e823bf22b7a2503.jpg";
const ipadCase = "https://i.pinimg.com/736x/f7/8c/86/f78c86d61d7404a1a7b355be7993b033.jpg";
const galaxyCase = "https://i.pinimg.com/736x/ff/ff/55/ffff55b0d4bcb546c3a7402949af3f90.jpg";

const filterTabs = ["All Cases", "Clear Cases", "Rugged Armor", "Leather Wraps", "Aramid Fiber", "MagSafe Compatible"];

const caseTypes = [
  { name: "Slim Cases", count: 98, checked: true },
  { name: "Rugged / Armor", count: 64 },
  { name: "Leather Wallet", count: 43 },
  { name: "Clear / Transparent", count: 57 },
  { name: "Folio / Flip", count: 31 },
];

const products = [
  { id: 1, title: "iPhone 15 Pro – Clear Grip Case", price: "₹1,599", img: clearTripCase, rating: 4.8, reviews: 924, tag: "BESTSELLER", wide: false },
  { id: 2, title: "iPhone 14 Pro – Aramid Fiber Case", price: "₹2,299", img: aramidCase, rating: 4.7, reviews: 431, tag: null, wide: false },
  { id: 3, title: "Everyday Silicone", price: "₹999", img: siliconCase, rating: 4.6, reviews: 212, tag: "NEW", wide: true, promo: true, promoTitle: "Everyday Silicone", promoSub: "Soft-touch protection. Comes from Nano Silicone Drop Protection with extra grip." },
  { id: 4, title: "iPhone 6 – Shockproof Bumper", price: "₹1,599", img: shockproofCase, rating: 4.4, reviews: 186, tag: null, wide: false },
  { id: 5, title: "iPhone 10 – Leather Wallet Case", price: "₹2,999", img: leatherCase, rating: 4.5, reviews: 98, tag: null, wide: false },
  { id: 6, title: "iPhone 13 – Everyday Slim Case", price: "₹1,299", img: clearAppleCase, rating: 4.6, reviews: 617, tag: null, wide: false },
];

const products2 = [
  { id: 7, title: "iPad Pro 12.9″", price: "₹4,999", img: ipadCase, rating: 4.7, reviews: 204, tag: null, wide: true, big: true },
  { id: 8, title: "iPhone 6 – Clear Apple Case", price: "₹1,599", img: clearAppleCase, rating: 4.4, reviews: 89, tag: null, wide: false },
  { id: 9, title: "Galaxy S24 Ultra – Rugged Series", price: "₹3,499", img: ruggedCase, rating: 4.9, reviews: 307, tag: "HOT", wide: true, tall: true },
  { id: 10, title: "iPhone 13 Pro – MagSafe Silicone", price: "₹2,100", img: siliconCase, rating: 4.5, reviews: 143, tag: null, wide: false },
];

function Stars({ reviews }) {
  return (
    <div className="cs-stars-row">
      <span className="cs-stars">★★★★★</span>
      <span className="cs-rating-count">({reviews})</span>
    </div>
  );
}

function ProductCard({ p }) {
  return (
    <div className={`cs-card ${p.wide ? "cs-card-wide" : ""} ${p.big ? "cs-card-big" : ""} ${p.tall ? "cs-card-tall" : ""} ${p.promo ? "cs-card-promo" : ""}`}>
      {p.promo ? (
        <>
          <div className="cs-promo-card-bg" style={{ backgroundImage: `url(${p.img})` }} />
          <div className="cs-promo-card-overlay" />
          <div className="cs-promo-card-content">
            <span className="cs-promo-eyebrow">SHOP COLLECTION</span>
            <h3>{p.promoTitle}</h3>
            <p>{p.promoSub}</p>
            <button className="cs-promo-shop-btn">Shop Collection</button>
          </div>
        </>
      ) : (
        <>
          <div className="cs-card-media">
            {p.tag && (
              <span className={`cs-tag ${p.tag === "HOT" ? "cs-tag-hot" : p.tag === "NEW" ? "cs-tag-new" : ""}`}>
                {p.tag}
              </span>
            )}
            <img src={p.img} alt={p.title} loading="lazy" />
            {p.big && (
              <div className="cs-card-big-label">
                <span className="cs-big-name">{p.title}</span>
                <span className="cs-big-price">{p.price}</span>
                <button className="cs-big-add">+</button>
              </div>
            )}
          </div>
          {!p.big && (
            <div className="cs-card-body">
              <Stars reviews={p.reviews} />
              <h3>{p.title}</h3>
              <div className="cs-card-price">{p.price}</div>
              <button className="cs-add-btn"><IoCartOutline /> Add to Cart</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function Cases() {
  return (
    <div className="cs">
      {/* Header */}
      <header className="cs-header">
        <div className="cs-header-inner">
          <a className="cs-logo" href="/">
            <div className="cs-logo-fallback">iM</div>
          </a>
          <nav className="cs-nav">
            <a href="/">Home</a>
            <a href="/skins">Skins</a>
            <a href="/cases" className="cs-nav-active">Cases</a>
            <a href="/stickers">Stickers</a>
            <a href="/#posters">Posters</a>
            <a href="/#customize">Customize</a>
            <a href="/#track">Track Order</a>
          </nav>
          <div className="cs-header-actions">
            <button className="cs-action-btn">
              <IoSearch className="cs-action-icon" />
              <span>Search</span>
            </button>
            <button className="cs-action-btn">
              <IoPersonCircle className="cs-action-icon" />
              <span>Sign In</span>
            </button>
            <button className="cs-action-btn cs-cart-btn">
              <IoCart className="cs-action-icon" />
              <span className="cs-cart-badge">0</span>
              <span>Cart</span>
            </button>
          </div>
        </div>
      </header>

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

          {/* Mosaic grid row 1 */}
          <div className="cs-mosaic">
            {products.map((p) => <ProductCard key={p.id} p={p} />)}
          </div>

          {/* Mosaic grid row 2 */}
          <div className="cs-mosaic cs-mosaic-2">
            {products2.map((p) => <ProductCard key={p.id} p={p} />)}
          </div>

          <div className="cs-load">
            <button className="cs-load-btn">Load More Cases</button>
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="cs-footer">
        <div className="cs-container cs-footer-inner">
          <div className="cs-footer-brand">
            <div className="cs-logo-fallback">iM</div>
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
        <div className="cs-container cs-footer-bottom">
          <span>© 2024 GadgetWrap. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
