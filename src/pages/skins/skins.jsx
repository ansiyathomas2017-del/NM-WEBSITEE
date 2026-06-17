import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { IoSearch, IoPersonCircle, IoCart, IoChevronUp, IoChevronDown, IoStar, IoCartOutline, IoCheckmarkCircle } from "react-icons/io5";
import CatalogLayout from "../../components/catalog/CatalogLayout";
import HeroBanner from "../../components/catalog/HeroBanner";
import FilterSidebar from "../../components/catalog/FilterSidebar";
import ProductGrid from "../../components/catalog/ProductGrid";
import ProductCard from "../../components/catalog/ProductCard";

const skinImage1629 = "https://nm-mobiles-project.s3.ap-southeast-1.amazonaws.com/1629.jpg";
const skinImage1418 = "https://nm-mobiles-project.s3.ap-southeast-1.amazonaws.com/NE-1418.jpg";
const skinImage1493 = "https://nm-mobiles-project.s3.ap-southeast-1.amazonaws.com/NE-1493.jpg";
const skinImage1520 = "https://nm-mobiles-project.s3.ap-southeast-1.amazonaws.com/NE-1520.jpg";
const skinImage1537 = "https://nm-mobiles-project.s3.ap-southeast-1.amazonaws.com/NE-1537.jpg";
const skinImage1599 = "https://nm-mobiles-project.s3.ap-southeast-1.amazonaws.com/NE-1599.jpg";
const skinImage1602 = "https://nm-mobiles-project.s3.ap-southeast-1.amazonaws.com/NE-1602.jpg";
const skinImage1893 = "https://nm-mobiles-project.s3.ap-southeast-1.amazonaws.com/NE-1893.jpg";
const skinImage2115 = "https://nm-mobiles-project.s3.ap-southeast-1.amazonaws.com/NE-2115.jpg";
const skinImage307 = "https://nm-mobiles-project.s3.ap-southeast-1.amazonaws.com/NE-307.jpg";
const skinImage410 = "https://nm-mobiles-project.s3.ap-southeast-1.amazonaws.com/NE-410.jpg";
const skinImage706 = "https://nm-mobiles-project.s3.ap-southeast-1.amazonaws.com/NE-706.jpg";
const skinImage732 = "https://nm-mobiles-project.s3.ap-southeast-1.amazonaws.com/NE-732.jpg";

const skinBannerImages = [
  skinImage1629,
  skinImage1418,
  skinImage1493,
  skinImage1520,
];

const matteBlack = "https://i.pinimg.com/1200x/dc/03/02/dc0302337dcc48b8b95f08bc00d0e9e0.jpg";
const clearTripCase = "https://i.pinimg.com/736x/ff/ff/55/ffff55b0d4bcb546c3a7402949af3f90.jpg";
const aramidCase = "https://i.pinimg.com/1200x/81/da/75/81da75891cc81951d8bb07553fdae8a0.jpg";
const siliconCase = "https://i.pinimg.com/736x/1a/47/38/1a4738d7e2ed83f98e823bf22b7a2503.jpg";
const detail1 = "https://i.pinimg.com/1200x/a4/9f/1c/a49f1c682f842257e1b85b42167a7894.jpg";
const detail2 = "https://i.pinimg.com/1200x/81/da/75/81da75891cc81951d8bb07553fdae8a0.jpg";
const concrete = "https://i.pinimg.com/1200x/9f/51/20/9f5120c406d15a19b574c3b54b73d738.jpg";

const deviceTypes = [
  { name: "Mobile", count: 124, checked: true },
  { name: "Laptop", count: 86 },
  { name: "Camera- Body & Lens", count: 42 },
  { name: "Gaming Console", count: 31 },
  { name: "GoPro", count: 24 },
  { name: "Buds", count: 18 },
  { name: "Car Keys", count: 15 },
  { name: "Drone", count: 10 },
];

const materials = ["Transparent", "Plain", "Premium Matte", "Premium Embosed"];

const colors = [
  "#0b0b0b", "#e9e9e9", "#2b6fff", "#e53935", "#22c55e", "#f4d03f",
  "#9c27b0", "#fb8c00",
];

function getColorFamily(product) {
  if (product.title.includes("Textured Waves") || product.title.includes("Ray of Hope") || product.title.includes("BMW Edition")) return "white";
  if (product.title.includes("Alpha") || product.title.includes("Mustang Racer") || product.title.includes("Lion Pride")) return "black";
  if (product.title.includes("Galaxy Edge") || product.title.includes("Pink Monster")) return "purple";
  if (product.title.includes("The Roar")) return "orange";
  if (product.title.includes("GTRS Car")) return "red";
  if (product.title.includes("Pirate Crew")) return "black";
  if (product.title.includes("Green Mustang") || product.title.includes("Be Kind")) return "green";
  if (product.title.includes("Two Dimension")) return "blue";
  if (product.title.includes("Fragile Design")) return "yellow";

  return "black";
}

const colorLabels = {
  "#0b0b0b": "black",
  "#e9e9e9": "white",
  "#2b6fff": "blue",
  "#e53935": "red",
  "#22c55e": "green",
  "#f4d03f": "yellow",
  "#9c27b0": "purple",
  "#fb8c00": "orange",
};

// Design-based products instead of device-tied products
const allProducts = [
  { id: 1, title: "Textured Waves Skin", price: "₹250", img: skinImage1629, rating: 4.8, reviews: 712, tag: "NEW", material: "Premium Matte", deviceType: "Mobile" },
  { id: 2, title: "Alpha Skin", price: "₹250", img: skinImage1418, rating: 4.7, reviews: 1342, tag: "BESTSELLER", material: "Premium Matte", deviceType: "Mobile" },
  { id: 3, title: "Galaxy Edge Skin", price: "₹250", img: skinImage1493, rating: 4.5, reviews: 88, tag: null, material: "Premium Matte", deviceType: "Mobile" },
  { id: 4, title: "The Roar Skin", price: "₹250", img: skinImage1520, rating: 4.8, reviews: 312, tag: null, material: "Premium Embosed", deviceType: "Laptop" },
  { id: 5, title: "GTRS Car Skin", price: "₹250", img: skinImage1537, rating: 4.7, reviews: 154, tag: null, material: "Premium Matte", deviceType: "Laptop" },
  { id: 6, title: "Mustang Racer Skin", price: "₹250", img: skinImage1599, rating: 4.9, reviews: 420, tag: "HOT", material: "Premium Embosed", deviceType: "Laptop" },
  { id: 7, title: "Green Mustang Skin", price: "₹250", img: skinImage1602, rating: 4.4, reviews: 68, tag: null, material: "Plain", deviceType: "Mobile" },
  { id: 8, title: "BMW Edition Skin", price: "₹250", img: skinImage1602, rating: 4.6, reviews: 198, tag: null, material: "Transparent", deviceType: "Laptop" },
  { id: 9, title: "Two Dimension Skin", price: "₹250", img: skinImage1602, rating: 4.5, reviews: 74, tag: null, material: "Premium Embosed", deviceType: "Mobile" },
  { id: 10, title: "Fragile Design Skin", price: "₹250", img: skinImage1893, rating: 4.3, reviews: 52, tag: null, material: "Plain", deviceType: "Laptop" },
  { id: 11, title: "Be Kind Skin", price: "₹250", img: skinImage2115, rating: 4.7, reviews: 89, tag: null, material: "Premium Matte", deviceType: "Mobile" },
  { id: 12, title: "Pink Monster Skin", price: "₹250", img: skinImage307, rating: 4.5, reviews: 43, tag: null, material: "Plain", deviceType: "Laptop" },
  { id: 13, title: "Ray of Hope Skin", price: "₹250", img: skinImage410, rating: 4.2, reviews: 31, tag: null, material: "Premium Matte", deviceType: "Mobile" },
  { id: 14, title: "Lion Pride Skin", price: "₹250", img: skinImage706, rating: 4.6, reviews: 178, tag: null, material: "Transparent", deviceType: "Laptop" },
  { id: 15, title: "Pirate Crew Manga Skin", price: "₹299", img: skinImage732, rating: 4.9, reviews: 245, tag: "HOT", material: "Premium Embosed", deviceType: "Mobile" }
];


import Header from "../../components/Header";

export default function SkinsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const searchQuery = searchParams.get("search") || "";
  const initialDevice = searchParams.get("device");

  const [toastMessage] = useState("");
  const [deviceTypeOpen, setDeviceTypeOpen] = useState(true);
  const [materialsOpen, setMaterialsOpen] = useState(true);
  const [colorsOpen, setColorsOpen] = useState(true);

  // States for selected filters
  const [selectedDevices, setSelectedDevices] = useState(
    deviceTypes.some((device) => device.name === initialDevice) ? [initialDevice] : []
  );
  const [selectedMaterials, setSelectedMaterials] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);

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

  const handleColorToggle = (colorHex) => {
    const colorName = colorLabels[colorHex];
    if (!colorName) return;

    if (selectedColors.includes(colorName)) {
      setSelectedColors(selectedColors.filter((color) => color !== colorName));
    } else {
      setSelectedColors([...selectedColors, colorName]);
    }
  };

  const filteredProducts = allProducts.filter((p) => {
    const matchesDevice =
      selectedDevices.length === 0 || selectedDevices.includes(p.deviceType);
    const matchesMaterial =
      selectedMaterials.length === 0 || selectedMaterials.includes(p.material);
    const matchesColor =
      selectedColors.length === 0 || selectedColors.includes(getColorFamily(p));
    const matchesSearch =
      !searchQuery || p.title.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesDevice && matchesMaterial && matchesColor && matchesSearch;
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
        images={skinBannerImages}
        showText={false}
        imageLayout="single"
        imageFit="cover"
      />

      <section className="catalog-square-gallery" aria-label="Featured skin styles">
        <div className="catalog-square-gallery-header">
          <div>
            <p className="catalog-square-eyebrow">Curated skin styles</p>
            <h2>Pick a look that fits your vibe</h2>
          </div>
        </div>

        <div className="catalog-square-grid">
          {[
            { title: "Textured Waves", image: skinImage1629, tag: "Matte", descriptor: "Signature finish" },
            { title: "Galaxy Edge", image: skinImage1493, tag: "Gloss", descriptor: "Signature finish" },
            { title: "The Roar", image: skinImage1520, tag: "Embossed", descriptor: "Statement graphic" },
            { title: "GTRS Car", image: skinImage1537, tag: "Dynamic", descriptor: "Performance series" },
          ].map((item) => (
            <article key={item.title} className="catalog-square-card">
              <div className="catalog-square-media">
                <span className="catalog-square-phone-frame">
                  <img src={item.image} alt={item.title} />
                </span>
              </div>
              <div className="catalog-square-card-body">
                <span className="catalog-square-kicker">{item.descriptor}</span>
                <h3>{item.title}</h3>
                <span className="catalog-square-tag">{item.tag}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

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
              items: colors.map((c) => ({ colorHex: c, checked: selectedColors.includes(colorLabels[c]) })),
              onChange: handleColorToggle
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
            setSelectedColors([]);
            if (searchQuery) navigate(location.pathname);
          }}
        >
          {sortedProducts.map((p) => (
            <ProductCard key={p.id} p={p} activeCategory={getActiveCategory()} basePath="/skins" />
          ))}
        </ProductGrid>
      </div>
    </CatalogLayout>
  );
}



