import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { IoSearch, IoPersonCircle, IoCart, IoChevronUp, IoChevronDown, IoStar, IoCartOutline, IoCheckmarkCircle } from "react-icons/io5";
import { useCart } from "../../context/CartContext";
import CatalogLayout from "../../components/catalog/CatalogLayout";
import HeroBanner from "../../components/catalog/HeroBanner";
import FilterSidebar from "../../components/catalog/FilterSidebar";
import ProductGrid from "../../components/catalog/ProductGrid";
import ProductCard from "../../components/catalog/ProductCard";

// Import custom skin design images
import texturedWavesImg from "../../assets/textured_waves_skin.png";
import galaxyEdgeImg from "../../assets/galaxy_edge_skin.png";
import theRoarImg from "../../assets/the_roar_skin.png";
import gtrsCarImg from "../../assets/gtrs_car_skin.png";
import fragileDesignImg from "../../assets/fragile_design_skin.png";
import beKindImg from "../../assets/be_kind_skin.png";
import pinkMonsterImg from "../../assets/pink_monster_skin.png";
import spiderComicImg from "../../assets/spider_comic_skin.png";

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

// Cases images used to represent distinct textures
const clearTripCase = "https://i.pinimg.com/736x/ff/ff/55/ffff55b0d4bcb546c3a7402949af3f90.jpg";
const aramidCase = "https://i.pinimg.com/1200x/81/da/75/81da75891cc81951d8bb07553fdae8a0.jpg";
const leatherCase = "https://i.pinimg.com/1200x/47/3a/22/473a2298390f4c994104b5ead6835885.jpg";
const shockproofCase = "https://i.pinimg.com/1200x/9f/51/20/9f5120c406d15a19b574c3b54b73d738.jpg";
const clearAppleCase = "https://i.pinimg.com/1200x/2f/00/2c/2f002c723ddd2f5538d0808206e943b4.jpg";
const ruggedCase = "https://i.pinimg.com/1200x/58/e6/c3/58e6c36b01d8575a15b99ba8f1d19531.jpg";
const siliconCase = "https://i.pinimg.com/736x/1a/47/38/1a4738d7e2ed83f98e823bf22b7a2503.jpg";
const ipadCase = "https://i.pinimg.com/736x/f7/8c/86/f78c86d61d7404a1a7b355be7993b033.jpg";

const detail1 = "https://i.pinimg.com/1200x/a4/9f/1c/a49f1c682f842257e1b85b42167a7894.jpg";
const detail2 = "https://i.pinimg.com/1200x/81/da/75/81da75891cc81951d8bb07553fdae8a0.jpg";
const detail3 = "https://i.pinimg.com/736x/c7/07/31/c707315496b3eb44166785ebe4ee02bd.jpg";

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

// Design-based products instead of device-tied products
const allProducts = [
  { id: 1, title: "Textured Waves Skin", price: "₹250", img: texturedWavesImg, rating: 4.8, reviews: 712, tag: "NEW", material: "Premium Matte" },
  { id: 2, title: "Alpha Skin", price: "₹250", img: matteBlack, rating: 4.7, reviews: 1342, tag: "BESTSELLER", material: "Premium Matte" },
  { id: 3, title: "Galaxy Edge Skin", price: "₹250", img: galaxyEdgeImg, rating: 4.5, reviews: 88, tag: null, material: "Premium Matte" },
  { id: 4, title: "The Roar Skin", price: "₹250", img: theRoarImg, rating: 4.8, reviews: 312, tag: null, material: "Premium Embosed" },
  { id: 5, title: "GTRS Car Skin", price: "₹250", img: gtrsCarImg, rating: 4.7, reviews: 154, tag: null, material: "Premium Matte" },
  { id: 6, title: "Mustang Racer Skin", price: "₹250", img: aramidCase, rating: 4.9, reviews: 420, tag: "HOT", material: "Premium Embosed" },
  { id: 7, title: "Green Mustang Skin", price: "₹250", img: siliconCase, rating: 4.4, reviews: 68, tag: null, material: "Plain" },
  { id: 8, title: "BMW Edition Skin", price: "₹250", img: clearTripCase, rating: 4.6, reviews: 198, tag: null, material: "Transparent" },
  { id: 9, title: "Two Dimension Skin", price: "₹250", img: detail1, rating: 4.5, reviews: 74, tag: null, material: "Premium Embosed" },
  { id: 10, title: "Fragile Design Skin", price: "₹250", img: fragileDesignImg, rating: 4.3, reviews: 52, tag: null, material: "Plain" },
  { id: 11, title: "Be Kind Skin", price: "₹250", img: beKindImg, rating: 4.7, reviews: 89, tag: null, material: "Premium Matte" },
  { id: 12, title: "Pink Monster Skin", price: "₹250", img: pinkMonsterImg, rating: 4.5, reviews: 43, tag: null, material: "Plain" },
  { id: 13, title: "Ray of Hope Skin", price: "₹250", img: concrete, rating: 4.2, reviews: 31, tag: null, material: "Premium Matte" },
  { id: 14, title: "Lion Pride Skin", price: "₹250", img: detail2, rating: 4.6, reviews: 178, tag: null, material: "Transparent" },
  { id: 15, title: "Spider Comic Edition Skin", price: "₹299", img: spiderComicImg, rating: 4.9, reviews: 245, tag: "HOT", material: "Premium Embosed" }
];


import Header from "../../components/Header";

export default function SkinsPage() {
  const { addToCart } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  const searchQuery = new URLSearchParams(location.search).get("search") || "";

  const [toastMessage, setToastMessage] = useState("");
  const [deviceTypeOpen, setDeviceTypeOpen] = useState(true);
  const [materialsOpen, setMaterialsOpen] = useState(true);
  const [colorsOpen, setColorsOpen] = useState(true);

  // States for selected filters
  const [selectedDevices, setSelectedDevices] = useState([]);
  const [selectedMaterials, setSelectedMaterials] = useState([]);

  const getActiveCategory = () => {
    return selectedDevices.length > 0 ? selectedDevices[0] : "Mobile";
  };

  const resolveDeviceDetails = (cat) => {
    switch (cat) {
      case "Laptop":
        return { brand: "Apple", model: "MacBook Pro 16\"" };
      case "Camera- Body & Lens":
        return { brand: "Sony", model: "Sony A7IV" };
      case "Gaming Console":
        return { brand: "Sony", model: "PlayStation 5 (Disc)" };
      case "GoPro":
        return { brand: "GoPro", model: "GoPro Hero 12 Black" };
      case "Buds":
        return { brand: "Apple", model: "AirPods Pro 2" };
      case "Car Keys":
        return { brand: "Tesla", model: "Model Y Keycard" };
      case "Chargers":
        return { brand: "Anker", model: "Anker Prime 65W GaN" };
      case "Drone":
        return { brand: "DJI", model: "DJI Mini 4 Pro" };
      case "Gimbal":
        return { brand: "DJI", model: "DJI Osmo Mobile 6" };
      case "Flash":
        return { brand: "Godox", model: "Godox V1 Flash" };
      case "Mobile":
      default:
        return { brand: "Apple", model: "iPhone 15 Pro" };
    }
  };

  const handleAddToCart = (p) => {
    const activeCategory = getActiveCategory();
    const { brand, model } = resolveDeviceDetails(activeCategory);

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
    // Designs apply to all categories, so we bypass deviceType check
    const matchesMaterial = selectedMaterials.length === 0 || selectedMaterials.includes(p.material);
    const matchesSearch = !searchQuery || p.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesMaterial && matchesSearch;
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
    <CatalogLayout toastMessage={toastMessage}>
      <HeroBanner 
        bgImage={heroImg}
        badgeText="PREMIUM 3M VINYL"
        title={
          <>
            Second<br />Skin.
          </>
        }
        description="Ultra-precise wraps engineered to alter your device's DNA. Flawless fit, zero bulk, infinite aesthetics."
      />

      <div className="catalog-layout">
        <FilterSidebar 
          filterGroups={[
            {
              title: "Device Type",
              type: "checkbox",
              items: deviceTypes.map(d => ({ ...d, checked: selectedDevices.includes(d.name) })),
              onChange: handleDeviceToggle
            },
            {
              title: "Materials",
              type: "chip",
              items: materials.map(m => ({ name: m, checked: selectedMaterials.includes(m) })),
              onChange: handleMaterialToggle
            },
            {
              title: "Colors",
              type: "color",
              items: colors.map(c => ({ colorHex: c, checked: false })),
              onChange: () => {} // Colors not strictly implemented in logic
            }
          ]}
        />

        <ProductGrid
          searchQuery={searchQuery}
          sortedProducts={sortedProducts}
          selectedCategoryName={selectedDevices.length === 1 ? selectedDevices[0] : null}
          sortBy={sortBy}
          setSortBy={setSortBy}
          onResetFilters={() => {
            setSelectedDevices([]);
            setSelectedMaterials([]);
            if (searchQuery) navigate(location.pathname);
          }}
        >
          {sortedProducts.map((p, idx) => (
            <React.Fragment key={p.id}>
              {idx === 3 && (
                <div className="catalog-promo">
                  <div className="catalog-promo-text">
                    <div className="catalog-promo-eyebrow">ARTIST COLLABORATION</div>
                    <h3>The Cyber Void</h3>
                    <p>Limited edition holographic finishes designed by digital artist Vexx.</p>
                  </div>
                  <button className="catalog-promo-btn">Explore Collection</button>
                </div>
              )}
              <ProductCard p={p} activeCategory={getActiveCategory()} onAddToCart={handleAddToCart} basePath="/skins" />
            </React.Fragment>
          ))}
          {sortedProducts.length > 0 && sortedProducts.length < 4 && (
            <div className="catalog-promo">
              <div className="catalog-promo-text">
                <div className="catalog-promo-eyebrow">ARTIST COLLABORATION</div>
                <h3>The Cyber Void</h3>
                <p>Limited edition holographic finishes designed by digital artist Vexx.</p>
              </div>
              <button className="catalog-promo-btn">Explore Collection</button>
            </div>
          )}
        </ProductGrid>
      </div>
    </CatalogLayout>
  );
}
