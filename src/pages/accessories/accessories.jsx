import React, { useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { IoChevronUp, IoChevronDown, IoCartOutline, IoOptions, IoCheckmarkCircle } from "react-icons/io5";
import { useCart } from "../../context/CartContext";
import Header from "../../components/Header";
import "./accessories.css";
import imgBraidedCable from '../../assets/accessories/premium_braided_usb_cable.png';
import imgLeatherWrapsSrc from '../../assets/accessories/leather_wrap_image_1780977898841.png';
import imgDesktopChargerSrc from '../../assets/accessories/gan_charger_image_1780977880371.png';
import imgTechPouchSrc from '../../assets/accessories/tech_organizer_pouch.jpg';
import imgCableOrganizerSrc from '../../assets/accessories/014c2b7df1328758f24a7cd5a990b128.jpg';
import imgLightningCableSrc from '../../assets/accessories/b3d2552bcff1cd0423d0006e44f3a64b.jpg';
const accessoryHeroImg = "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=1200&q=80";

// High-quality images matching tech accessories
const imgGaNCharger = "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800&auto=format&fit=crop&q=80";
// const imgBraidedCable = "https://images.unsplash.com/photo-1580861311051-dc3276e38e07?w=800&auto=format&fit=crop&q=80";
const imgTechPouch = imgTechPouchSrc;
const imgCableOrganizer = imgCableOrganizerSrc;
const imgDesktopCharger = imgDesktopChargerSrc;
const imgLeatherWraps = imgLeatherWrapsSrc;
const imgSlingBag = "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800&auto=format&fit=crop&q=80";
const imgLightningCable = imgLightningCableSrc;

const categoryTabs = [
  { label: "All Accessories", value: [] },
  { label: "Chargers", value: ["Chargers"] },
  { label: "Cables", value: ["Cables"] },
  { label: "Organizers & Pouches", value: ["Organizers", "Pouches"] }
];

const accessoryTypes = [
  { name: "Chargers", key: "Chargers" },
  { name: "Cables", key: "Cables" },
  { name: "Organizers", key: "Organizers" },
  { name: "Pouches", key: "Pouches" },
];

const compatibilityOptions = [
  "Universal", "iPhone 15", "MacBook Pro", "iPad", "USB-C Devices"
];

const products = [
  { id: 401, title: "65W GaN Fast Charger", price: "₹1,999", img: imgGaNCharger, rating: 4.8, reviews: 924, tag: "BESTSELLER", category: "Chargers", accessoryType: "Chargers", compatibility: "Universal", color: "Stealth Black", brand: "Universal", model: "Fast Charger" },
  { id: 402, title: "Premium Braided USB-C Cable (2m)", price: "₹799", img: imgBraidedCable, rating: 4.7, reviews: 431, tag: "NEW", category: "Cables", accessoryType: "Cables", compatibility: "USB-C Devices", color: "Midnight Blue", brand: "Universal", model: "USB-C Cable" },
  { id: 403, title: "Tech Organizer Pouch", price: "₹1,499", img: imgTechPouch, rating: 4.6, reviews: 212, tag: "NEW", category: "Pouches", accessoryType: "Pouches", compatibility: "Universal", color: "Stealth Black", brand: "Universal", model: "Organizer" },
  { id: 404, title: "Desktop Cable Organizer (Magnetic)", price: "₹499", img: imgCableOrganizer, rating: 4.5, reviews: 186, tag: null, category: "Organizers", accessoryType: "Organizers", compatibility: "Universal", color: "Stealth Black", brand: "Universal", model: "Cable Guide" },
  { id: 405, title: "100W Multi GaN Desktop Charger", price: "₹3,499", img: imgDesktopCharger, rating: 4.9, reviews: 307, tag: "HOT", category: "Chargers", accessoryType: "Chargers", compatibility: "MacBook Pro", color: "Stealth Black", brand: "Universal", model: "GaN Pro Charger" },
  { id: 406, title: "Premium Leather Cable Wrap (3-Pack)", price: "₹399", img: imgLeatherWraps, rating: 4.6, reviews: 143, tag: null, category: "Organizers", accessoryType: "Organizers", compatibility: "Universal", color: "Stealth Black", brand: "Universal", model: "Cable Strap" },
  { id: 407, title: "Minimalist Tech Sling Bag", price: "₹2,999", img: imgSlingBag, rating: 4.8, reviews: 98, tag: null, category: "Pouches", accessoryType: "Pouches", compatibility: "iPad", color: "Sage Green", brand: "Universal", model: "Sling Bag" },
  { id: 408, title: "Heavy Duty Braided Lightning Cable (1.2m)", price: "₹899", img: imgLightningCableSrc, rating: 4.5, reviews: 72, tag: null, category: "Cables", accessoryType: "Cables", compatibility: "iPhone 15", color: "Arctic White", brand: "Apple", model: "Lightning Cable" }
];

function Stars({ reviews }) {
  return (
    <div className="ac-stars-row">
      <span className="ac-stars">★★★★★</span>
      <span className="ac-rating-count">({reviews})</span>
    </div>
  );
}

function ProductCard({ p, onAddToCart }) {
  return (
    <Link to={`/accessories/${p.id}`} className="ac-card" style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
      <div className="ac-card-media">
        {p.tag && (
          <span className={`ac-tag ${p.tag === "HOT" ? "ac-tag-hot" : p.tag === "NEW" ? "ac-tag-new" : ""}`}>
            {p.tag}
          </span>
        )}
        <img src={p.img} alt={p.title} loading="lazy" />
      </div>
      <div className="ac-card-body">
        <Stars reviews={p.reviews} />
        <h3 style={{ fontSize: '13px', fontWeight: '600', margin: '4px 0 6px 0', lineHeight: '1.4' }}>{p.title}</h3>
        <div className="ac-card-price" style={{ margin: 0 }}>{p.price}</div>
        <button 
          className="ac-add-btn" 
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); onAddToCart(p); }}
          style={{ marginTop: '12px' }}
        >
          <IoCartOutline /> Add to Cart
        </button>
      </div>
    </Link>
  );
}

export default function Accessories() {
  const { addToCart } = useCart();
  const location = useLocation();
  const searchQuery = new URLSearchParams(location.search).get("search") || "";
  const [toastMessage, setToastMessage] = useState("");
  
  // State for selected category filtering (empty by default to show all)
  const [selectedCategories, setSelectedCategories] = useState([]);
  
  // Sidebar selection states (empty by default so they are unselected until clicked)
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [selectedCompatibilities, setSelectedCompatibilities] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  
  const [typeOpen, setTypeOpen] = useState(true);
  const [compatibilityOpen, setCompatibilityOpen] = useState(true);
  const [colorOpen, setColorOpen] = useState(true);
  const [sortBy, setSortBy] = useState("popularity");

  const handleCategoryToggle = (category) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  const handleTypeToggle = (type) => {
    if (selectedTypes.includes(type)) {
      setSelectedTypes(selectedTypes.filter((t) => t !== type));
    } else {
      setSelectedTypes([...selectedTypes, type]);
    }
  };

  const handleCompatibilityToggle = (comp) => {
    if (selectedCompatibilities.includes(comp)) {
      setSelectedCompatibilities(selectedCompatibilities.filter((c) => c !== comp));
    } else {
      setSelectedCompatibilities([...selectedCompatibilities, comp]);
    }
  };

  const handleColorToggle = (color) => {
    if (selectedColors.includes(color)) {
      setSelectedColors(selectedColors.filter((c) => c !== color));
    } else {
      setSelectedColors([...selectedColors, color]);
    }
  };

  const handleTabClick = (tabValue) => {
    setSelectedCategories(tabValue);
  };

  const isTabActive = (tabValue) => {
    if (tabValue.length !== selectedCategories.length) return false;
    return tabValue.every(v => selectedCategories.includes(v));
  };

  const handleResetFilters = () => {
    setSelectedCategories([]);
    setSelectedTypes([]);
    setSelectedCompatibilities([]);
    setSelectedColors([]);
  };

  const filteredProducts = products.filter((p) => {
    const matchesSearch = !searchQuery || p.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(p.category);
    const matchesType = selectedTypes.length === 0 || selectedTypes.includes(p.accessoryType);
    const matchesCompatibility = selectedCompatibilities.length === 0 || selectedCompatibilities.includes(p.compatibility);
    const matchesColor = selectedColors.length === 0 || selectedColors.includes(p.color);
    return matchesSearch && matchesCategory && matchesType && matchesCompatibility && matchesColor;
  });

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
    return b.reviews - a.reviews;
  });

  const handleAddToCart = (p) => {
    addToCart(p, 1, {
      brand: p.brand,
      model: p.model,
      type: "accessories",
      finish: p.color
    });

    setToastMessage(`Added ${p.title} to cart!`);
    setTimeout(() => setToastMessage(""), 3000);
  };

  return (
    <div className="ac">
      <Header />

      {toastMessage && (
        <div className="ac-toast">
          <IoCheckmarkCircle className="ac-toast-icon" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Shared Page Content Container */}
      <div className="shared-container">
        {/* Hero */}
        <section className="ac-hero">
          <div className="ac-hero-left">
            <div className="ac-hero-badge">PREMIUM ADD-ONS</div>
            <h1 style={{ color: "white" }}>Power Up.<br />Stay Organized.</h1>
            <p>Sleek fast chargers, ultra-durable braided cables, and handcrafted organizers. Perfect companions designed to fit seamlessly into your modern tech setup.</p>
            <div className="ac-hero-btns">
              <button className="ac-hero-primary" onClick={handleResetFilters}>Shop All →</button>
              <span className="ac-hero-rating">★ 4.8 Average Rating</span>
            </div>
          </div>
          <div className="ac-hero-right">
            <div className="ac-hero-right-bg" style={{ backgroundImage: `url(${accessoryHeroImg})` }} />
            <div className="ac-hero-new-arrival">
              <span className="ac-new-arrival-tag">NEW ARRIVAL</span>
              <div className="ac-new-arrival-title">GaN Chargers</div>
              <div className="ac-new-arrival-sub">Explore Collection</div>
            </div>
          </div>
        </section>

        {/* Filter tabs */}
        <div className="ac-filter-row">
          <div className="ac-filter-tabs">
            {categoryTabs.map((tab) => (
              <button 
                key={tab.label} 
                className={`ac-filter-tab ${isTabActive(tab.value) ? "ac-filter-tab-active" : ""}`}
                onClick={() => handleTabClick(tab.value)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <button className="ac-more-filters"><IoOptions /> More Filters</button>
        </div>

        {/* Main layout */}
        <div className="ac-layout">
          {/* Sidebar */}
          <aside className="ac-sidebar">
            {/* Accessory Type Filter Group */}
            <div className="ac-filter-group">
              <div className="ac-filter-head" onClick={() => setTypeOpen(!typeOpen)}>
                <h4>Accessory Type</h4>
                {typeOpen ? <IoChevronUp className="ac-caret" /> : <IoChevronDown className="ac-caret" />}
              </div>
              <div className={`ac-filter-list ${typeOpen ? "ac-filter-open" : "ac-filter-closed"}`}>
                {accessoryTypes.map((cat) => {
                  const count = products.filter(p => p.accessoryType === cat.key).length;
                  return (
                    <div className="ac-filter-item" key={cat.key}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                        <input 
                          type="checkbox" 
                          checked={selectedTypes.includes(cat.key)} 
                          onChange={() => handleTypeToggle(cat.key)}
                          style={{ cursor: 'pointer' }}
                        />
                        {cat.name}
                      </label>
                      <span className="ac-filter-count">{count}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Compatibility Filter Group */}
            <div className="ac-filter-group">
              <div className="ac-filter-head" onClick={() => setCompatibilityOpen(!compatibilityOpen)}>
                <h4>Compatibility</h4>
                {compatibilityOpen ? <IoChevronUp className="ac-caret" /> : <IoChevronDown className="ac-caret" />}
              </div>
              <div className={`ac-chip-group ${compatibilityOpen ? "ac-filter-open" : "ac-filter-closed"}`}>
                {compatibilityOptions.map((comp) => {
                  const isActive = selectedCompatibilities.includes(comp);
                  return (
                    <button 
                      key={comp} 
                      className={`ac-chip ${isActive ? "ac-chip-active" : ""}`}
                      onClick={() => handleCompatibilityToggle(comp)}
                    >
                      {comp}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Color Filter Group */}
            <div className="ac-filter-group">
              <div className="ac-filter-head" onClick={() => setColorOpen(!colorOpen)}>
                <h4>Color / Finish</h4>
                {colorOpen ? <IoChevronUp className="ac-caret" /> : <IoChevronDown className="ac-caret" />}
              </div>
              <div className={`ac-chip-group ${colorOpen ? "ac-filter-open" : "ac-filter-closed"}`}>
                {["Stealth Black", "Midnight Blue", "Arctic White", "Sage Green"].map((color) => {
                  const isActive = selectedColors.includes(color);
                  return (
                    <button 
                      key={color} 
                      className={`ac-chip ${isActive ? "ac-chip-active" : ""}`}
                      onClick={() => handleColorToggle(color)}
                    >
                      {color}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Content */}
          <main className="ac-content">
            <div className="ac-toolbar">
              <div className="ac-toolbar-info">
                {searchQuery ? (
                  <>Showing results for "<strong>{searchQuery}</strong>" ({sortedProducts.length} accessories)</>
                ) : (
                  <>Showing <strong>{sortedProducts.length}</strong> accessories</>
                )}
              </div>
              <div className="ac-sort">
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
            {sortedProducts.length === 0 ? (
              <div className="ac-no-results" style={{ padding: '48px 0', textAlign: 'center', background: '#f8f9fa', borderRadius: '16px', border: '1px solid #e7e7ea', width: '100%', gridColumn: '1 / -1', marginBottom: '32px' }}>
                <h3 style={{ fontSize: '20px', marginBottom: '8px', fontWeight: '700', color: '#0c0d10' }}>No accessories found</h3>
                <p style={{ color: '#6b7280', fontSize: '14px' }}>Try searching for a different keyword or category.</p>
                <button 
                  className="ac-load-btn" 
                  style={{ marginTop: '16px', padding: '10px 24px', fontSize: '13px', cursor: 'pointer' }}
                  onClick={handleResetFilters}
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="ac-grid">
                {sortedProducts.map((p) => <ProductCard key={p.id} p={p} onAddToCart={handleAddToCart} />)}
              </div>
            )}

            <div className="ac-load">
              <button className="ac-load-btn">Load More Accessories</button>
            </div>
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="ac-footer">
        <div className="shared-container ac-footer-inner">
          <div className="ac-footer-brand">
            <img src="/src/assets/logo.png" alt="IM Logo" className="ac-logo-img" style={{ height: '40px', marginBottom: '16px' }} />
            <p>Premium tech customization and protection. Designed with precision, built for aesthetics.</p>
            <div className="ac-socials">
              <a href="#">𝕏</a>
              <a href="#">ⓘ</a>
              <a href="#">▶</a>
            </div>
          </div>
          <div className="ac-footer-col">
            <h5>Shop</h5>
            <a href="/skins">All Skins</a>
            <a href="/cases">All Cases</a>
            <a href="/stickers">All Stickers</a>
            <a href="/#customize">Customize</a>
            <a href="/#track">Track Order</a>
          </div>
          <div className="ac-footer-col">
            <h5>Support</h5>
            <a href="#">Help Center</a>
            <a href="#">Track Order</a>
            <a href="#">Returns</a>
            <a href="#">Installation Guides</a>
            <a href="#">Contact Us</a>
          </div>
          <div className="ac-footer-col">
            <h5>Company</h5>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
        <div className="shared-container ac-footer-bottom">
          <span>© 2026 GadgetWrap. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
