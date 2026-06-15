import React, { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { IoSearch, IoPersonCircle, IoCart, IoChevronUp, IoCartOutline, IoOptions, IoCheckmarkCircle } from "react-icons/io5";
import "./screenprotectors.css";
import { useCart } from "../../context/CartContext";
import Header from "../../components/Header";
import CatalogLayout from "../../components/catalog/CatalogLayout";
import HeroBanner from "../../components/catalog/HeroBanner";
import FilterSidebar from "../../components/catalog/FilterSidebar";
import ProductGrid from "../../components/catalog/ProductGrid";
import ProductCard from "../../components/catalog/ProductCard";

const protectorHeroImg = "";

const tempered9h = "/src/pages/screenprotectors/images/aebe2156774ffd9fe1c08d5ec5d73a7a.jpg";
const privetacyScreen = "/src/pages/screenprotectors/images/9f87bbf6e9e1755d3c057839570bb4fc.jpg";
const antiGlare = "/src/pages/screenprotectors/images/ca6597e919bf9898fbbf5e6dd0ab960b.jpg";
const blueLightScreen = "/src/pages/screenprotectors/images/e9933a92043458948bf1ad0ef91d91f0.jpg";
const ceramicScreen = "/src/pages/screenprotectors/images/aebe2156774ffd9fe1c08d5ec5d73a7a.jpg";
const samsungScreen = "/src/pages/screenprotectors/images/9f87bbf6e9e1755d3c057839570bb4fc.jpg";
const ipadScreen = "/src/pages/screenprotectors/images/6cec69419822f7a9a0a4a95c2f496daa.jpg";
const tabletScreen = "/src/pages/screenprotectors/images/d55e55e70e19cf270fa74ae4bd6d37a4.jpg";
const watchScreen = "/src/pages/screenprotectors/images/fe033763b90048c828d02ad7597ba240.jpg";

const filterTabs = ["All Protectors", "Tempered Glass", "Privacy Screen", "Anti-Glare", "Blue Light Filter"];

const deviceTypes = [
  { name: "Mobile", count: 8 },
  { name: "Tablet", count: 3 },
  { name: "Watch", count: 1 },
];

const materials = [
  { name: "Tempered Glass 9H", count: 5 },
  { name: "Tempered Glass 11D", count: 1 },
  { name: "Matte Finish", count: 2 },
  { name: "Ceramic Coating", count: 1 },
  { name: "Privacy Glass", count: 2 },
  { name: "Blue Light Filter", count: 2 },
];

const colorOptions = [
  { name: "Clear", hex: "#ffffff" },
  { name: "Black", hex: "#111827" },
  { name: "Blue", hex: "#2563eb" },
  { name: "Silver", hex: "#d1d5db" },
  { name: "Rose", hex: "#fb7185" },
];

const products = [
  { id: 1, title: "iPhone 15 Pro – Tempered Glass Screen Guard", price: "₹499", img: "/src/pages/screenprotectors/images/e9933a92043458948bf1ad0ef91d91f0.jpg", rating: 4.8, reviews: 924, tag: "BESTSELLER", deviceType: "Mobile", material: "Tempered Glass 9H", color: "Clear" },
  { id: 2, title: "Galaxy S24 Ultra – Privacy Screen Protector", price: "₹699", img: "/src/pages/screenprotectors/images/ca6597e919bf9898fbbf5e6dd0ab960b.jpg", rating: 4.7, reviews: 431, tag: "NEW", deviceType: "Mobile", material: "Privacy Glass", color: "Black" },
  { id: 3, title: "iPad Air 5 – Anti-Glare Screen Guard", price: "₹899", img: "/src/pages/screenprotectors/images/aebe2156774ffd9fe1c08d5ec5d73a7a.jpg", rating: 4.6, reviews: 212, tag: "NEW", deviceType: "Tablet", material: "Matte Finish", color: "Silver" },
  { id: 4, title: "iPhone 14 Pro – Blue Light Filter Screen", price: "₹599", img: "/src/pages/screenprotectors/images/4b8b29d91993d3cba15b64776f825e8e.jpg", rating: 4.4, reviews: 186, tag: null, deviceType: "Mobile", material: "Blue Light Filter", color: "Clear" },
  { id: 5, title: "Pixel 8 Pro – Ceramic Coated Protector", price: "₹799", img: "/src/pages/screenprotectors/images/1ad4daaa4eed340ebdcfff9d49f5a901.jpg", rating: 4.5, reviews: 98, tag: null, deviceType: "Mobile", material: "Ceramic Coating", color: "Blue" },
  { id: 6, title: "Galaxy S24 – Standard Glass Protector", price: "₹449", img: "/src/pages/screenprotectors/images/fe033763b90048c828d02ad7597ba240.jpg", rating: 4.6, reviews: 617, tag: null, deviceType: "Mobile", material: "Tempered Glass 11D", color: "Black" },
  { id: 7, title: "iPad Pro 12.9″ – Matte Finish Guard", price: "₹1,299", img: "/src/pages/screenprotectors/images/d55e55e70e19cf270fa74ae4bd6d37a4.jpg", rating: 4.7, reviews: 204, tag: null, deviceType: "Tablet", material: "Matte Finish", color: "Silver" },
  { id: 8, title: "Samsung Tab S9 – Tempered Glass Screen", price: "₹799", img: "/src/pages/screenprotectors/images/6cec69419822f7a9a0a4a95c2f496daa.jpg", rating: 4.9, reviews: 307, tag: "HOT", deviceType: "Tablet", material: "Tempered Glass 9H", color: "Clear" },
  { id: 9, title: "iPhone 13 – Ultra-Clear Protector", price: "₹399", img: "/src/pages/screenprotectors/images/e21907f16b4336083204a3ed9c3ec704.jpg", rating: 4.5, reviews: 143, tag: null, deviceType: "Mobile", material: "Tempered Glass 9H", color: "Clear" },
  { id: 10, title: "OnePlus 12 – Privacy Glass Guard", price: "₹549", img: "/src/pages/screenprotectors/images/9f87bbf6e9e1755d3c057839570bb4fc.jpg", rating: 4.6, reviews: 89, tag: null, deviceType: "Mobile", material: "Privacy Glass", color: "Blue" },
  { id: 11, title: "Apple Watch Series 9 – Sapphire Glass", price: "₹649", img: "/src/pages/screenprotectors/images/f5d9d08f21a3da5ea166460e4010cdd9.jpg", rating: 4.7, reviews: 156, tag: null, deviceType: "Watch", material: "Tempered Glass 9H", color: "Black" },
  { id: 12, title: "Xiaomi 14 – Anti-Blue Light Screen", price: "₹499", img: "/src/pages/screenprotectors/images/15e4f879eb00cbe326032af4e5cf77dd.jpg", rating: 4.4, reviews: 72, tag: null, deviceType: "Mobile", material: "Blue Light Filter", color: "Rose" },
];

function Stars({ reviews }) {
  return (
    <div className="sp-stars-row">
      <span className="sp-stars">★★★★★</span>
      <span className="sp-rating-count">({reviews})</span>
    </div>
  );
}

export default function ScreenProtectors() {
  const { addToCart } = useCart();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const initialFilter = searchParams.get("filter");
  const initialDevice = searchParams.get("device");
  const [toastMessage, setToastMessage] = useState("");
  const [activeFilter, setActiveFilter] = useState(
    filterTabs.includes(initialFilter) ? initialFilter : "All Protectors"
  );
  const [selectedDevices, setSelectedDevices] = useState(
    deviceTypes.some((device) => device.name === initialDevice) ? [initialDevice] : []
  );
  const [selectedMaterials, setSelectedMaterials] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);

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
    } else if (lower.includes("iphone 13")) {
      brand = "Apple";
      model = "iPhone 13";
    } else if (lower.includes("iphone 15")) {
      brand = "Apple";
      model = "iPhone 15";
    } else if (lower.includes("galaxy s24 ultra") || lower.includes("s24 ultra")) {
      brand = "Samsung";
      model = "Galaxy S24 Ultra";
    } else if (lower.includes("galaxy s24") || lower.includes("s24")) {
      brand = "Samsung";
      model = "Galaxy S24";
    } else if (lower.includes("pixel 8 pro")) {
      brand = "Google";
      model = "Pixel 8 Pro";
    } else if (lower.includes("ipad pro")) {
      brand = "Apple";
      model = "iPad Pro 12.9″";
    } else if (lower.includes("ipad air")) {
      brand = "Apple";
      model = "iPad Air 5";
    } else if (lower.includes("samsung tab")) {
      brand = "Samsung";
      model = "Galaxy Tab S9";
    } else if (lower.includes("watch")) {
      brand = "Apple";
      model = "Apple Watch Series 9";
    } else if (lower.includes("oneplus")) {
      brand = "OnePlus";
      model = "OnePlus 12";
    } else if (lower.includes("xiaomi")) {
      brand = "Xiaomi";
      model = "Xiaomi 14";
    }

    const added = addToCart(p, 1, {
      brand,
      model,
      type: "screen protector"
    });
    if (!added) return;

    setToastMessage(`Added ${p.title} (${brand} ${model}) to cart!`);
    setTimeout(() => setToastMessage(""), 3000);
  };

  const [sortBy, setSortBy] = useState("popularity");

  const handleDeviceToggle = (name) => {
    setSelectedDevices((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const handleMaterialToggle = (name) => {
    setSelectedMaterials((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const handleColorToggle = (hex) => {
    setSelectedColors((prev) =>
      prev.includes(hex) ? prev.filter((item) => item !== hex) : [...prev, hex]
    );
  };

  const filteredProducts = useMemo(() => {
    const colorNameByHex = Object.fromEntries(
      colorOptions.map((item) => [item.hex, item.name])
    );

    const matchesCategory = (product) => {
      if (activeFilter === "All Protectors") return true;

      const title = product.title.toLowerCase();
      const filterKey = activeFilter.toLowerCase();

      if (filterKey.includes("tempered")) {
        return title.includes("tempered") || title.includes("glass");
      }
      if (filterKey.includes("privacy")) {
        return title.includes("privacy");
      }
      if (filterKey.includes("anti")) {
        return title.includes("anti") || title.includes("glare");
      }
      if (filterKey.includes("blue")) {
        return title.includes("blue") || title.includes("light");
      }

      return true;
    };

    return products.filter((product) => {
      const matchesDevice =
        selectedDevices.length === 0 || selectedDevices.includes(product.deviceType);
      const matchesMaterial =
        selectedMaterials.length === 0 || selectedMaterials.includes(product.material);
      const matchesColor =
        selectedColors.length === 0 ||
        selectedColors.some((hex) => product.color === colorNameByHex[hex]);

      return matchesCategory(product) && matchesDevice && matchesMaterial && matchesColor;
    });
  }, [activeFilter, selectedDevices, selectedMaterials, selectedColors]);

  const heroSlides = [
    "/src/assets/screen_protector_hero.png",
    "/src/pages/screenprotectors/images/e9933a92043458948bf1ad0ef91d91f0.jpg",
    "/src/pages/screenprotectors/images/ca6597e919bf9898fbbf5e6dd0ab960b.jpg"
  ];

  return (
    <CatalogLayout toastMessage={toastMessage}>
      <HeroBanner 
        images={heroSlides}
        showText={false}
      />

      <div className="sp-filter-row">
        <div className="sp-filter-tabs">
          {filterTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`sp-filter-tab ${activeFilter === tab ? "sp-filter-tab-active" : ""}`}
              onClick={() => setActiveFilter(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
        <button type="button" className="sp-more-filters">
          <IoOptions /> Filter
        </button>
      </div>

      <div className="catalog-layout">
        <FilterSidebar 
          filterGroups={[
            {
              title: "Device Type",
              type: "checkbox",
              items: deviceTypes.map((item) => ({
                name: item.name,
                count: item.count,
                checked: selectedDevices.includes(item.name),
              })),
              onChange: handleDeviceToggle,
            },
            {
              title: "Material",
              type: "chip",
              items: materials.map((item) => ({
                name: item.name,
                checked: selectedMaterials.includes(item.name),
              })),
              onChange: handleMaterialToggle,
            },
            {
              title: "Color",
              type: "color",
              items: colorOptions.map((item) => ({
                colorHex: item.hex,
                checked: selectedColors.includes(item.hex),
              })),
              onChange: handleColorToggle,
            },
          ]}
        />

        <ProductGrid
          searchQuery={""}
          sortedProducts={filteredProducts}
          selectedCategoryName={null}
          sortBy={sortBy}
          setSortBy={setSortBy}
          onResetFilters={() => {}}
        >
          {filteredProducts.map((p) => (
            <ProductCard key={p.id} p={p} activeCategory={null} onAddToCart={handleAddToCart} basePath="/screenprotectors" />
          ))}
        </ProductGrid>
      </div>
    </CatalogLayout>
  );
}
