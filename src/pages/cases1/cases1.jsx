import React, { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { IoSearch, IoPersonCircle, IoCart, IoChevronUp, IoChevronDown, IoCartOutline, IoOptions, IoCheckmarkCircle, IoPhonePortraitOutline, IoClose } from "react-icons/io5";
import { useCart } from "../../context/CartContext";
import "./cases1.css";

const caseHeroImg = "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=1200&q=80";
const newArrivalImg = "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80";

// Distinct high-quality Unsplash and verified URLs matching each product type
const imgClearGripPhone = "https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=800&auto=format&fit=crop&q=80";
const imgAramidFiberPhone = "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80";
const imgSiliconePhone = "https://images.unsplash.com/photo-1605787020600-b9ebd5df1d07?w=800&auto=format&fit=crop&q=80";
const imgLeatherWalletPhone = "https://i.pinimg.com/1200x/47/3a/22/473a2298390f4c994104b5ead6835885.jpg";
const imgEverydaySlimPhone = "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&auto=format&fit=crop&q=80";
const imgDefenderPhone = "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&auto=format&fit=crop&q=80";
const imgMagSafeSiliconePhone = "https://images.unsplash.com/photo-1605787020600-b9ebd5df1d07?w=800&auto=format&fit=crop&q=80";

const imgMacBookClearShell = "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80";
const imgMacBookCarbonShell = "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&auto=format&fit=crop&q=80";
const imgDellXpsLeatherCover = "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&auto=format&fit=crop&q=80";
const imgLenovoThinkpadRuggedBumper = "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=80";
const imgHpSpectreSlimClear = "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80";

const categoryTabs = [
  { label: "All Cases", value: [] },
  { label: "Mobiles", value: ["Mobiles"] },
  { label: "laptop-Mac", value: ["laptop-Mac"] },
  { label: "laptop-Windows", value: ["laptop-Windows"] }
];

const caseTypes = [
  { name: "Slim Cases", key: "Slim Cases" },
  { name: "Rugged / Armor", key: "Rugged / Armor" },
  { name: "Leather Wallet", key: "Leather Wallet" },
  { name: "Clear / Transparent", key: "Clear / Transparent" },
  { name: "Folio / Flip", key: "Folio / Flip" },
];

const compatibilityOptions = [
  "iPhone 15", "iPhone 14", "Galaxy S24", "MacBook Pro", "MacBook Air", "Dell XPS 13", "Lenovo ThinkPad", "HP Spectre"
];

// Brand → Model mapping for device selection
const brandModels = {
  "Apple": ["iPhone 15", "iPhone 15 Plus", "iPhone 14", "iPhone 13", "MacBook Pro", "MacBook Air"],
  "Samsung": ["Galaxy S24", "Galaxy S23", "Galaxy Z Fold 5", "Galaxy Z Flip 5"],
  "Dell": ["XPS 13", "XPS 15", "Inspiron 14"],
  "Lenovo": ["ThinkPad X1", "IdeaPad Slim 5", "Legion 5"],
  "HP": ["Spectre x360", "Pavilion 15", "Envy 14"],
  "OnePlus": ["OnePlus 12", "OnePlus 11", "OnePlus Nord 3"],
  "Google": ["Pixel 8 Pro", "Pixel 8", "Pixel 7a"],
  "Xiaomi": ["Xiaomi 14", "Redmi Note 13 Pro", "POCO F5"],
};

const products = [
  { id: 1, title: "iPhone 15 Pro – Clear Grip Case", price: "₹1,599", img: imgClearGripPhone, rating: 4.8, reviews: 924, tag: "BESTSELLER", category: "Mobiles", caseType: "Clear / Transparent", material: "Polycarbonate", compatibility: "iPhone 15" },
  { id: 2, title: "iPhone 14 Pro – Aramid Fiber Case", price: "₹3,299", img: imgAramidFiberPhone, rating: 4.7, reviews: 431, tag: "NEW", category: "Mobiles", caseType: "Slim Cases", material: "Aramid", compatibility: "iPhone 14" },
  { id: 3, title: "Everyday Silicone Case", price: "₹999", img: imgSiliconePhone, rating: 4.6, reviews: 212, tag: "NEW", category: "Mobiles", caseType: "Slim Cases", material: "Silicone", compatibility: "iPhone 15" },
  { id: 4, title: "MacBook Pro 14″ – Matte Clear Hard Shell", price: "₹2,499", img: imgMacBookClearShell, rating: 4.7, reviews: 186, tag: null, category: "laptop-Mac", caseType: "Clear / Transparent", material: "Polycarbonate", compatibility: "MacBook Pro" },
  { id: 5, title: "iPhone 15 – Leather Wallet Case", price: "₹2,899", img: imgLeatherWalletPhone, rating: 4.5, reviews: 98, tag: null, category: "Mobiles", caseType: "Leather Wallet", material: "Leather", compatibility: "iPhone 15" },
  { id: 6, title: "iPhone 13 – Everyday Slim Case", price: "₹1,299", img: imgEverydaySlimPhone, rating: 4.6, reviews: 617, tag: null, category: "Mobiles", caseType: "Slim Cases", material: "TPU", compatibility: "iPhone 13" },
  { id: 7, title: "MacBook Air M2 – Carbon Fiber Shell", price: "₹2,999", img: imgMacBookCarbonShell, rating: 4.8, reviews: 204, tag: null, category: "laptop-Mac", caseType: "Slim Cases", material: "Aramid", compatibility: "MacBook Air" },
  { id: 8, title: "Galaxy S24 Ultra – Defender Series", price: "₹3,499", img: imgDefenderPhone, rating: 4.9, reviews: 307, tag: "HOT", category: "Mobiles", caseType: "Rugged / Armor", material: "TPU", compatibility: "Galaxy S24" },
  { id: 9, title: "iPhone 15 Plus – MagSafe Silicone", price: "₹2,199", img: imgMagSafeSiliconePhone, rating: 4.5, reviews: 143, tag: null, category: "Mobiles", caseType: "Slim Cases", material: "Silicone", compatibility: "iPhone 15" },
  { id: 10, title: "Dell XPS 13 – Executive Leather Cover", price: "₹3,499", img: imgDellXpsLeatherCover, rating: 4.6, reviews: 88, tag: null, category: "laptop-Windows", caseType: "Folio / Flip", material: "Leather", compatibility: "Dell XPS 13" },
  { id: 11, title: "Lenovo ThinkPad X1 – Rugged Bumper Case", price: "₹2,999", img: imgLenovoThinkpadRuggedBumper, rating: 4.5, reviews: 54, tag: "NEW", category: "laptop-Windows", caseType: "Rugged / Armor", material: "TPU", compatibility: "Lenovo ThinkPad" },
  { id: 12, title: "HP Spectre x360 – Ultra-Slim Clear Case", price: "₹2,299", img: imgHpSpectreSlimClear, rating: 4.7, reviews: 72, tag: null, category: "laptop-Windows", caseType: "Clear / Transparent", material: "Polycarbonate", compatibility: "HP Spectre" }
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
      <Link to={`/cases/${p.id}`} className="cs-card-link-wrapper" style={{ display: 'block', color: 'inherit', textDecoration: 'none' }}>
        <div className="cs-card-media">
          {p.tag && (
            <span className={`cs-tag ${p.tag === "HOT" ? "cs-tag-hot" : p.tag === "NEW" ? "cs-tag-new" : ""}`}>
              {p.tag}
            </span>
          )}
          <img src={p.img} alt={p.title} loading="lazy" />
        </div>
      </Link>
      <div className="cs-card-body">
        <Link to={`/cases/${p.id}`} style={{ display: 'block', color: 'inherit', textDecoration: 'none', marginBottom: '8px' }}>
          <Stars reviews={p.reviews} />
          <h3 style={{ fontSize: '13px', fontWeight: '600', margin: '4px 0 6px 0', lineHeight: '1.4' }}>{p.title}</h3>
          <div className="cs-card-price" style={{ margin: 0 }}>{p.price}</div>
        </Link>
        <button 
          className="cs-add-btn" 
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); onAddToCart(p); }}
          style={{ marginTop: '12px' }}
        >
          <IoCartOutline /> Add to Cart
        </button>
      </div>
    </div>
  );
}

import Header from "../../components/Header";

export default function Cases() {
  const { addToCart } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  const searchQuery = new URLSearchParams(location.search).get("search") || "";
  const [toastMessage, setToastMessage] = useState("");

  // Device selector state
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedModel, setSelectedModel] = useState("");
  const [deviceConfirmed, setDeviceConfirmed] = useState(false);
  
  // State for selected category filtering (empty by default to show all)
  const [selectedCategories, setSelectedCategories] = useState([]);
  
  // Sidebar selection states (empty by default so they are unselected until clicked)
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [selectedMaterials, setSelectedMaterials] = useState([]);
  const [selectedCompatibilities, setSelectedCompatibilities] = useState([]);
  
  const [categoryOpen, setCategoryOpen] = useState(true);
  const [typeOpen, setTypeOpen] = useState(true);
  const [materialOpen, setMaterialOpen] = useState(true);
  const [compatibilityOpen, setCompatibilityOpen] = useState(true);
  const [sortBy, setSortBy] = useState("popularity");

  const handleBrandChange = (brand) => {
    setSelectedBrand(brand);
    setSelectedModel("");
    setDeviceConfirmed(false);
  };

  const handleModelChange = (model) => {
    setSelectedModel(model);
  };

  const handleDeviceConfirm = () => {
    if (selectedBrand && selectedModel) {
      setDeviceConfirmed(true);
    }
  };

  const handleDeviceClear = () => {
    setSelectedBrand("");
    setSelectedModel("");
    setDeviceConfirmed(false);
  };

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

  const handleMaterialToggle = (material) => {
    if (selectedMaterials.includes(material)) {
      setSelectedMaterials(selectedMaterials.filter((m) => m !== material));
    } else {
      setSelectedMaterials([...selectedMaterials, material]);
    }
  };

  const handleCompatibilityToggle = (comp) => {
    if (selectedCompatibilities.includes(comp)) {
      setSelectedCompatibilities(selectedCompatibilities.filter((c) => c !== comp));
    } else {
      setSelectedCompatibilities([...selectedCompatibilities, comp]);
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
    setSelectedMaterials([]);
    setSelectedCompatibilities([]);
    setSelectedBrand("");
    setSelectedModel("");
    setDeviceConfirmed(false);
    if (searchQuery) {
      navigate(location.pathname);
    }
  };

  // Match selected model to product compatibility
  const matchesDevice = (product) => {
    if (!deviceConfirmed || !selectedModel) return true;
    const model = selectedModel.toLowerCase();
    const compat = product.compatibility.toLowerCase();
    // Check if the selected model matches the product's compatibility
    return compat.includes(model) || model.includes(compat);
  };

  const filteredProducts = products.filter((p) => {
    const matchesSearch = !searchQuery || p.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(p.category);
    const matchesType = selectedTypes.length === 0 || selectedTypes.includes(p.caseType);
    const matchesMaterial = selectedMaterials.length === 0 || selectedMaterials.includes(p.material);
    const matchesCompatibility = selectedCompatibilities.length === 0 || selectedCompatibilities.includes(p.compatibility);
    const matchesDeviceSelection = matchesDevice(p);
    return matchesSearch && matchesCategory && matchesType && matchesMaterial && matchesCompatibility && matchesDeviceSelection;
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
    // popularity / bestselling
    return b.reviews - a.reviews;
  });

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
    } else if (lower.includes("macbook pro 14")) {
      brand = "Apple";
      model = "MacBook Pro 14\"";
    } else if (lower.includes("macbook air m2") || lower.includes("macbook air")) {
      brand = "Apple";
      model = "MacBook Air M2 (13-inch)";
    } else if (lower.includes("dell xps 13") || lower.includes("xps 13")) {
      brand = "Dell";
      model = "XPS 13";
    } else if (lower.includes("thinkpad x1") || lower.includes("lenovo")) {
      brand = "Lenovo";
      model = "ThinkPad X1 Carbon";
    } else if (lower.includes("spectre x360") || lower.includes("hp")) {
      brand = "HP";
      model = "Spectre x360";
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

      {/* Device Selector Banner */}
      <div className={`cs-device-selector ${deviceConfirmed ? 'cs-device-selector-confirmed' : ''}`}>
        <div className="cs-device-selector-icon">
          <IoPhonePortraitOutline />
        </div>
        <div className="cs-device-selector-content">
          {!deviceConfirmed ? (
            <>
              <div className="cs-device-selector-title">Find the perfect case for your device</div>
              <div className="cs-device-selector-controls">
                <select
                  className="cs-device-select"
                  value={selectedBrand}
                  onChange={(e) => handleBrandChange(e.target.value)}
                >
                  <option value="">Select Brand</option>
                  {Object.keys(brandModels).map((brand) => (
                    <option key={brand} value={brand}>{brand}</option>
                  ))}
                </select>
                <select
                  className="cs-device-select"
                  value={selectedModel}
                  onChange={(e) => handleModelChange(e.target.value)}
                  disabled={!selectedBrand}
                >
                  <option value="">{selectedBrand ? 'Select Model' : 'Select brand first'}</option>
                  {selectedBrand && brandModels[selectedBrand]?.map((model) => (
                    <option key={model} value={model}>{model}</option>
                  ))}
                </select>
                <button
                  className="cs-device-confirm-btn"
                  onClick={handleDeviceConfirm}
                  disabled={!selectedBrand || !selectedModel}
                >
                  Show Cases
                </button>
              </div>
            </>
          ) : (
            <div className="cs-device-selector-confirmed-row">
              <div className="cs-device-confirmed-text">
                Showing cases for <strong>{selectedBrand} {selectedModel}</strong>
              </div>
              <button className="cs-device-change-btn" onClick={handleDeviceClear}>
                <IoClose /> Change Device
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Filter tabs */}
      <div className="cs-filter-row">
        <div className="cs-filter-tabs">
          {categoryTabs.map((tab) => (
            <button 
              key={tab.label} 
              className={`cs-filter-tab ${isTabActive(tab.value) ? "cs-filter-tab-active" : ""}`}
              onClick={() => handleTabClick(tab.value)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <button className="cs-more-filters"><IoOptions /> More Filters</button>
      </div>

      {/* Main layout */}
      <div className="cs-layout">
        {/* Sidebar */}
        <aside className="cs-sidebar">
          {/* Device Category Filter Group */}
          <div className="cs-filter-group">
            <div className="cs-filter-head" onClick={() => setCategoryOpen(!categoryOpen)}>
              <h4>Device Category</h4>
              {categoryOpen ? <IoChevronUp className="cs-caret" /> : <IoChevronDown className="cs-caret" />}
            </div>
            <div className={`cs-filter-list ${categoryOpen ? "cs-filter-open" : "cs-filter-closed"}`}>
              {[
                { name: "Mobiles", key: "Mobiles" },
                { name: "MacBook Cases", key: "laptop-Mac" },
                { name: "Windows Cases", key: "laptop-Windows" }
              ].map((cat) => {
                const count = products.filter(p => p.category === cat.key).length;
                return (
                  <div className="cs-filter-item" key={cat.key}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                      <input 
                        type="checkbox" 
                        checked={selectedCategories.includes(cat.key)} 
                        onChange={() => handleCategoryToggle(cat.key)}
                        style={{ cursor: 'pointer' }}
                      />
                      {cat.name}
                    </label>
                    <span className="cs-filter-count">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Case Type Filter Group */}
          <div className="cs-filter-group">
            <div className="cs-filter-head" onClick={() => setTypeOpen(!typeOpen)}>
              <h4>Case Type</h4>
              {typeOpen ? <IoChevronUp className="cs-caret" /> : <IoChevronDown className="cs-caret" />}
            </div>
            <div className={`cs-filter-list ${typeOpen ? "cs-filter-open" : "cs-filter-closed"}`}>
              {caseTypes.map((c) => {
                const count = products.filter(p => p.caseType === c.key).length;
                return (
                  <div className="cs-filter-item" key={c.key}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                      <input 
                        type="checkbox" 
                        checked={selectedTypes.includes(c.key)} 
                        onChange={() => handleTypeToggle(c.key)}
                        style={{ cursor: 'pointer' }}
                      />
                      {c.name}
                    </label>
                    <span className="cs-filter-count">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Material Filter Group */}
          <div className="cs-filter-group">
            <div className="cs-filter-head" onClick={() => setMaterialOpen(!materialOpen)}>
              <h4>Material</h4>
              {materialOpen ? <IoChevronUp className="cs-caret" /> : <IoChevronDown className="cs-caret" />}
            </div>
            <div className={`cs-chip-group ${materialOpen ? "cs-filter-open" : "cs-filter-closed"}`}>
              {["Silicone", "Aramid", "Leather", "Polycarbonate", "TPU"].map((m) => {
                const isActive = selectedMaterials.includes(m);
                return (
                  <button 
                    key={m} 
                    className={`cs-chip ${isActive ? "cs-chip-active" : ""}`}
                    onClick={() => handleMaterialToggle(m)}
                  >
                    {m}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Compatibility Filter Group */}
          <div className="cs-filter-group">
            <div className="cs-filter-head" onClick={() => setCompatibilityOpen(!compatibilityOpen)}>
              <h4>Compatibility</h4>
              {compatibilityOpen ? <IoChevronUp className="cs-caret" /> : <IoChevronDown className="cs-caret" />}
            </div>
            <div className={`cs-chip-group ${compatibilityOpen ? "cs-filter-open" : "cs-filter-closed"}`}>
              {compatibilityOptions.map((comp) => {
                const isActive = selectedCompatibilities.includes(comp);
                return (
                  <button 
                    key={comp} 
                    className={`cs-chip ${isActive ? "cs-chip-active" : ""}`}
                    onClick={() => handleCompatibilityToggle(comp)}
                  >
                    {comp}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Content */}
        <main className="cs-content">
          <div className="cs-toolbar">
            <div className="cs-toolbar-info">
              {searchQuery ? (
                <>Showing results for "<strong>{searchQuery}</strong>" ({sortedProducts.length} cases)</>
              ) : (
                <>Showing <strong>{sortedProducts.length}</strong> cases{selectedCategories.length === 1 ? ` for ${selectedCategories[0]}` : ""}</>
              )}
            </div>
            <div className="cs-sort">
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
            <div className="cs-no-results" style={{ padding: '48px 0', textAlign: 'center', background: '#f8f9fa', borderRadius: '16px', border: '1px solid #e7e7ea', width: '100%', gridColumn: '1 / -1', marginBottom: '32px' }}>
              <h3 style={{ fontSize: '20px', marginBottom: '8px', fontWeight: '700', color: '#0c0d10' }}>No cases found</h3>
              <p style={{ color: '#6b7280', fontSize: '14px' }}>Try searching for a different keyword or category.</p>
              <button 
                className="cs-load-btn" 
                style={{ marginTop: '16px', padding: '10px 24px', fontSize: '13px', cursor: 'pointer' }}
                onClick={handleResetFilters}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="cs-grid">
              {sortedProducts.map((p) => <ProductCard key={p.id} p={p} onAddToCart={handleAddToCart} />)}
            </div>
          )}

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
          <span>© 2026 GadgetWrap. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
