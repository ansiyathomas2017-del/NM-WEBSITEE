import React, { useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { IoChevronUp, IoChevronDown, IoCartOutline, IoOptions, IoCheckmarkCircle } from "react-icons/io5";
import { useCart } from "../../context/CartContext";
import Header from "../../components/Header";
import CatalogLayout from "../../components/catalog/CatalogLayout";
import HeroBanner from "../../components/catalog/HeroBanner";
import FilterSidebar from "../../components/catalog/FilterSidebar";
import ProductGrid from "../../components/catalog/ProductGrid";
import ProductCard from "../../components/catalog/ProductCard";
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

export default function Accessories() {
  const { addToCart } = useCart();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const searchQuery = searchParams.get("search") || "";
  const initialCategory = searchParams.get("category");
  const [toastMessage, setToastMessage] = useState("");
  
  // State for selected category filtering (empty by default to show all)
  const [selectedCategories, setSelectedCategories] = useState(
    categoryTabs.some((tab) => tab.value.includes(initialCategory)) ? [initialCategory] : []
  );
  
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
    const added = addToCart(p, 1, {
      brand: p.brand,
      model: p.model,
      type: "accessories",
      finish: p.color
    });
    if (!added) return;

    setToastMessage(`Added ${p.title} to cart!`);
    setTimeout(() => setToastMessage(""), 3000);
  };

  return (
    <CatalogLayout toastMessage={toastMessage}>
      <HeroBanner 
        bgImage="/src/assets/accessories_hero.jpg"
        badgeText="ESSENTIAL GEAR"
        title={
          <>
            Power up.<br />Protect.
          </>
        }
        description="Premium chargers, cables, and mounts. Engineered to integrate flawlessly into your workflow."
      />

      {/* Filter tabs */}
      <div className="ac-filter-row" style={{ maxWidth: '1440px', padding: '0 40px', margin: '0 auto 24px', display: 'flex', justifyContent: 'space-between' }}>
        <div className="ac-filter-tabs" style={{ display: 'flex', gap: '8px' }}>
          {categoryTabs.map((tab) => (
            <button 
              key={tab.label} 
              className={`ac-filter-tab ${isTabActive(tab.value) ? "ac-filter-tab-active" : ""}`}
              onClick={() => handleTabClick(tab.value)}
              style={{
                padding: '8px 16px', borderRadius: '99px', border: '1px solid var(--line)', background: '#fff',
                fontWeight: isTabActive(tab.value) ? '600' : '500', color: isTabActive(tab.value) ? 'var(--accent)' : 'var(--ink)'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <button className="ac-more-filters" style={{ border: 'none', background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', fontWeight: '500' }}>
          <IoOptions /> More Filters
        </button>
      </div>

      <div className="catalog-layout">
        <FilterSidebar 
          filterGroups={[
            {
              title: "Category",
              type: "checkbox",
              items: [
                { name: "Chargers", key: "Chargers" },
                { name: "Cables", key: "Cables" },
                { name: "Mounts", key: "Mounts" },
                { name: "Power Banks", key: "Power Banks" }
              ].map(c => ({ name: c.name, count: products.filter(p => p.category === c.key).length, checked: selectedCategories.includes(c.key) })),
              onChange: (name) => {
                handleCategoryToggle(name);
              }
            },
            {
              title: "Compatibility",
              type: "chip",
              items: compatibilityOptions.map(m => ({ name: m, checked: selectedCompatibilities.includes(m) })),
              onChange: handleCompatibilityToggle
            }
          ]}
        />

        <ProductGrid
          searchQuery={searchQuery}
          sortedProducts={sortedProducts}
          selectedCategoryName={selectedCategories.length === 1 ? selectedCategories[0] : null}
          sortBy={sortBy}
          setSortBy={setSortBy}
          onResetFilters={handleResetFilters}
        >
          {sortedProducts.map((p) => (
            <ProductCard key={p.id} p={p} activeCategory={selectedCategories[0]} onAddToCart={handleAddToCart} basePath="/accessories" />
          ))}
        </ProductGrid>
      </div>
    </CatalogLayout>
  );
}
