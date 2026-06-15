import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate, useLocation } from "react-router-dom";
import { 
  IoSearch, IoPersonCircle, IoCart, IoChevronUp, IoChevronDown, 
  IoStar, IoCartOutline, IoCheckmarkCircle, IoArrowBack, 
  IoShareOutline, IoHeartOutline, IoChevronForwardOutline 
} from "react-icons/io5";
import Header from "../../components/Header";
import { useCart } from "../../context/CartContext";
import "./accessorypage.css";
import imgBraidedCable from '../../assets/accessories/premium_braided_usb_cable.png';
import imgLeatherWrapsSrc from '../../assets/accessories/leather_wrap_image_1780977898841.png';
import imgDesktopChargerSrc from '../../assets/accessories/gan_charger_image_1780977880371.png';
import imgTechPouchSrc from '../../assets/accessories/tech_organizer_pouch.jpg';
import imgCableOrganizerSrc from '../../assets/accessories/014c2b7df1328758f24a7cd5a990b128.jpg';
import imgLightningCableSrc from '../../assets/accessories/b3d2552bcff1cd0423d0006e44f3a64b.jpg';
// Import custom skin design images
import texturedWavesImg from "../../assets/textured_waves_skin.png";
import galaxyEdgeImg from "../../assets/galaxy_edge_skin.png";
import theRoarImg from "../../assets/the_roar_skin.png";
import gtrsCarImg from "../../assets/gtrs_car_skin.png";
import fragileDesignImg from "../../assets/fragile_design_skin.png";
import beKindImg from "../../assets/be_kind_skin.png";
import pinkMonsterImg from "../../assets/pink_monster_skin.png";
import spiderComicImg from "../../assets/spider_comic_skin.png";

// Product images matching skins page
const seafoamSkin = "https://i.pinimg.com/736x/1a/47/38/1a4738d7e2ed83f98e823bf22b7a2503.jpg";
const matteBlack = "https://i.pinimg.com/1200x/dc/03/02/dc0302337dcc48b8b95f08bc00d0e9e0.jpg";
const coralMatte = "https://i.pinimg.com/736x/ff/ff/55/ffff55b0d4bcb546c3a7402949af3f90.jpg";
const carbonFiber = "https://i.pinimg.com/1200x/81/da/75/81da75891cc81951d8bb07553fdae8a0.jpg";
const mahoganyWood = "https://i.pinimg.com/1200x/47/3a/22/473a2298390f4c994104b5ead6835885.jpg";
const concrete = "https://i.pinimg.com/1200x/9f/51/20/9f5120c406d15a19b574c3b54b73d738.jpg";
const honeycomb = "https://i.pinimg.com/736x/f7/8c/86/f78c86d61d7404a1a7b355be7993b033.jpg";
const clearMatte = "https://i.pinimg.com/1200x/2f/00/2c/2f002c723ddd2f5538d0808206e943b4.jpg";
const titanium = "https://i.pinimg.com/1200x/58/e6/c3/58e6c36b01d8575a15b99ba8f1d19531.jpg";

// Detail views extra images (Pinterest references for tech details)
const detail1 = "https://i.pinimg.com/1200x/47/3a/22/473a2298390f4c994104b5ead6835885.jpg"; // angled phone
const detail2 = "https://i.pinimg.com/1200x/9b/ef/20/9bef200d1864740abc133df3c17d2cc7.jpg"; // camera close-up
const detail3 = "https://i.pinimg.com/1200x/30/1a/12/301a121571a5a6b79145321262bbae8f.jpg"; // bottom ports detailed
const activeImg = "https://i.pinimg.com/736x/e4/38/03/e43803bb1d25510695b5c8b64d970832.jpg"; // high-res vinyl detail

const clearTripCase = "https://i.pinimg.com/736x/ff/ff/55/ffff55b0d4bcb546c3a7402949af3f90.jpg";
const aramidCase = "https://i.pinimg.com/1200x/81/da/75/81da75891cc81951d8bb07553fdae8a0.jpg";
const ruggedCase = "https://i.pinimg.com/1200x/58/e6/c3/58e6c36b01d8575a15b99ba8f1d19531.jpg";
const siliconCase = "https://i.pinimg.com/736x/1a/47/38/1a4738d7e2ed83f98e823bf22b7a2503.jpg";
const ipadCase = "https://i.pinimg.com/736x/f7/8c/86/f78c86d61d7404a1a7b355be7993b033.jpg";

const productsDb = {
  "401": { id: 401, title: "65W GaN Fast Charger", price: 1999, img: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800&q=80", rating: 4.8, reviews: 924, tag: "BESTSELLER", desc: "Ultra-compact 65W GaN charger that can power your laptop, tablet, and phone simultaneously. Advanced gallium nitride tech ensures cool operation." },
  "402": { id: 402, title: "Premium Braided USB-C Cable (2m)", price: 799, img: imgBraidedCable, rating: 4.7, reviews: 431, tag: "NEW", desc: "Tangle-free, ultra-durable braided nylon cable supporting up to 100W PD fast charging and 480Mbps data transfer." },
  "403": { id: 403, title: "Tech Organizer Pouch", price: 1499, img: imgTechPouchSrc, rating: 4.6, reviews: 212, tag: "NEW", desc: "Water-resistant tech pouch with smart internal organization. Perfect for chargers, cables, power banks, and hard drives." },
  "404": { id: 404, title: "Desktop Cable Organizer (Magnetic)", price: 499, img: imgCableOrganizerSrc, rating: 4.5, reviews: 186, tag: null, desc: "Keep your workspace tidy with this magnetic cable organizer. Easy to attach and adjust." },
  "405": { id: 405, title: "100W Multi GaN Desktop Charger", price: 3499, img: imgDesktopChargerSrc, rating: 4.9, reviews: 307, tag: "HOT", desc: "The ultimate desktop power station. 4 ports, 100W maximum output, capable of fast-charging two laptops at once." },
  "406": { id: 406, title: "Premium Leather Cable Wrap (3-Pack)", price: 399, img: imgLeatherWrapsSrc, rating: 4.6, reviews: 143, tag: null, desc: "Handcrafted full-grain leather wraps to keep your cables neatly coiled and stylish." },
  "407": { id: 407, title: "Minimalist Tech Sling Bag", price: 2999, img: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800&q=80", rating: 4.8, reviews: 98, tag: null, desc: "A sleek, lightweight sling designed specifically for your everyday tech carry, including a dedicated iPad sleeve." },
  "408": { id: 408, title: "Heavy Duty Braided Lightning Cable (1.2m)", price: 899, img: imgLightningCableSrc, rating: 4.5, reviews: 72, tag: null, desc: "MFi certified lightning cable built with Kevlar core for maximum durability." }
};

const similarAccessories = [
  { id: 1, title: "Textured Waves Skin", price: "₹250", img: texturedWavesImg, rating: 4.8, reviews: 712, tag: "NEW" },
  { id: 2, title: "Alpha Skin", price: "₹250", img: matteBlack, rating: 4.7, reviews: 1342, tag: "BESTSELLER" },
  { id: 3, title: "Galaxy Edge Skin", price: "₹250", img: galaxyEdgeImg, rating: 4.5, reviews: 88 },
  { id: 5, title: "GTRS Car Skin", price: "₹250", img: gtrsCarImg, rating: 4.7, reviews: 154 }
];

const bestSellers = [
  { id: 101, title: "Galaxy S24 Ultra - Matte White Case", price: "₹1,099", img: "https://i.pinimg.com/736x/c7/07/31/c707315496b3eb44166785ebe4ee02bd.jpg", rating: 4.8, reviews: 1215 },
  { id: 102, title: "iPhone 14 - Rugged Armor Case", price: "₹2,289", img: "https://i.pinimg.com/1200x/47/3a/22/473a2298390f4c994104b5ead6835885.jpg", rating: 4.7, reviews: 2420 },
  { id: 103, title: "Pixel 8 Pro - Clear Grip Case", price: "₹1,589", img: "https://i.pinimg.com/1200x/2f/00/2c/2f002c723ddd2f5538d0808206e943b4.jpg", rating: 4.5, reviews: 923 },
  { id: 104, title: "AirPods Pro - Leather Case", price: "₹999", img: "https://i.pinimg.com/736x/ff/ff/55/ffff55b0d4bcb546c3a7402949af3f90.jpg", rating: 4.6, reviews: 839 }
];

const initialReviews = [
  {
    id: 1,
    name: "Michael S.",
    verified: true,
    rating: 5,
    date: "3 days ago",
    title: "Looks incredible on my home office",
    comment: "The level of detail on this skin is insane. I got the large size with the matte black frame and it completely transforms my workspace. The paper quality is very thick and premium. Highly recommend to who wants a gaming vibe."
  },
  {
    id: 2,
    name: "Sarah M.",
    verified: true,
    rating: 5,
    date: "1 week ago",
    title: "Great quality frame",
    comment: "I was hesitant to buy the framed version because shipping frames usually results in broken glass, but this was packed incredibly well. The plexiglass is clear and light, and the matte finish feels premium. The print is sharp."
  }
];

const brandModelsMap = {
  "Apple": ["iPhone 15 Pro Max", "iPhone 15 Pro", "iPhone 15 Plus", "iPhone 15", "iPhone 14 Pro Max", "iPhone 14 Pro", "iPhone 14 Plus", "iPhone 14", "iPhone 13 Pro Max", "iPhone 13 Pro", "iPhone 13", "MacBook Pro 16\"", "MacBook Pro 14\"", "MacBook Air M2", "AirPods Pro 2", "AirPods Max"],
  "OnePlus": ["OnePlus 12", "OnePlus 12R", "OnePlus 11", "OnePlus 11R", "OnePlus 10 Pro", "OnePlus Nord CE 4", "OnePlus Nord 3", "OnePlus Open"],
  "Samsung": ["Galaxy S24 Ultra", "Galaxy S24+", "Galaxy S24", "Galaxy S23 Ultra", "Galaxy S23+", "Galaxy S23", "Galaxy S22 Ultra", "Galaxy Z Fold 5", "Galaxy Z Flip 5", "Galaxy A55 5G", "Galaxy A35 5G"],
  "Nothing Phone": ["Nothing Phone (2)", "Nothing Phone (1)", "Nothing Phone (2a)"],
  "Realme": ["Realme GT 6", "Realme GT 6T", "Realme 12 Pro+ 5G", "Realme 12+ 5G", "Realme Narzo 70 Pro", "Realme 11 Pro+"],
  "Poco": ["Poco F6 5G", "Poco X6 Pro 5G", "Poco M6 Pro 5G", "Poco F5 5G", "Poco C65"],
  "Xiaomi Redmi": ["Redmi Note 13 Pro+ 5G", "Redmi Note 13 Pro", "Redmi Note 13 5G", "Xiaomi 14 Ultra", "Xiaomi 14", "Redmi 12 5G"],
  "Oppo": ["Oppo Find X7 Ultra", "Oppo Reno 11 Pro 5G", "Oppo Reno 11 5G", "Oppo F25 Pro 5G", "Oppo A78"],
  "Vivo": ["Vivo X100 Pro", "Vivo V30 Pro", "Vivo V30", "Vivo T3 5G", "Vivo Y200 5G"],
  "IQOO": ["iQOO 12 5G", "iQOO Neo 9 Pro", "iQOO Z9 5G", "iQOO Z9x 5G", "iQOO 11 Pro"],
  "Asus": ["ROG Phone 8 Pro", "ROG Phone 8", "ROG Phone 7 Ultimate", "ROG Phone 6", "Zenfone 10", "Zenfone 9"],
  "Google": ["Pixel 8 Pro", "Pixel 8", "Pixel 8a", "Pixel 7 Pro", "Pixel 7", "Pixel 7a", "Pixel 6a"],
  "Huawei Honor": ["Honor Magic 6 Pro", "Honor 90", "Honor X9b 5G", "Honor Choice Smartwatch"],
  "Motorola": ["Motorola Edge 50 Ultra", "Motorola Edge 50 Pro", "Motorola Edge 50 Fusion", "Motorola Edge 40 Neo", "Motorola Moto G85 5G", "Motorola Moto G64 5G", "Motorola Razr 50 Ultra"],
  "Nokia": ["Nokia XR21", "Nokia G42 5G", "Nokia X30 5G", "Nokia 2660 Flip", "Nokia 5710 XpressAudio"],
  "Blackberry": ["BlackBerry Key2", "BlackBerry KeyOne", "BlackBerry Motion", "BlackBerry Evolve X"],
  "10. or G": ["10.or G", "10.or D", "10.or E", "10.or G2"],
  "Infinix": ["Infinix GT 20 Pro", "Infinix Note 40 Pro+ 5G", "Infinix Note 40 Pro", "Infinix Zero 30 5G", "Infinix Smart 8"],
  "Lenovo": ["Legion Y70", "Legion Phone Duel 2", "Lenovo K14 Plus", "ThinkPad X1 Carbon"],
  "LG": ["LG Wing", "LG Velvet", "LG V60 ThinQ 5G", "LG G8X ThinQ"],
  "Micromax": ["Micromax IN Note 2", "Micromax IN 2c", "Micromax IN Note 1", "Micromax IN 1b"],
  "Tecno": ["Tecno Camon 30 Premier 5G", "Tecno Camon 30 5G", "Tecno Pova 6 Pro 5G", "Tecno Phantom V Fold", "Tecno Phantom V Flip"],
  "Lava": ["Lava Agni 2 5G", "Lava Blaze Curve 5G", "Lava Yuva 3 Pro", "Lava O2", "Lava Storm 5G"],
  "Sony": ["Sony A7IV", "Sony FE 24-70mm f/2.8 GM II", "PlayStation 5 (Disc)", "PlayStation 5 Slim", "PlayStation 4 Pro", "WF-1000XM5", "WH-1000XM4"],
  "Dell": ["XPS 15", "XPS 13"],
  "Microsoft": ["Xbox Series X", "Xbox Series S"],
  "Nintendo": ["Nintendo Switch OLED", "Nintendo Switch"],
  "Tesla": ["Model Y Keycard", "Model 3 Keycard"],
  "Anker": ["Anker Prime 65W GaN", "Anker Nano II 30W", "Apple 20W USB-C"],
  "DJI": ["DJI Mini 4 Pro", "DJI Air 3", "DJI Osmo Mobile 6", "DJI Pocket 3"],
  "Godox": ["Godox V1 Flash", "Godox V860III"],
  "GoPro": ["GoPro Hero 12 Black", "GoPro Hero 11 Black"]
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

export default function SkinDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const location = useLocation();
  const categoryParam = new URLSearchParams(location.search).get("category") || "Mobile";
  
  // Default to Matte Black (id 2) if not found
  const product = productsDb[id] || productsDb["401"];
  
  // States
  const [activeImg, setActiveImg] = useState(product.img);
  const [colorOption, setColorOption] = useState("Pro Edition");
  const [quantity, setQuantity] = useState(1);
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedModel, setSelectedModel] = useState("");
  const [isCustomModel, setIsCustomModel] = useState(false);
  const [customModelText, setCustomModelText] = useState("");
  const [writeReviewOpen, setWriteReviewOpen] = useState(false);
  const [reviewsList, setReviewsList] = useState(initialReviews);
  const [toastMessage, setToastMessage] = useState("");
  
  // Form states
  const [formName, setFormName] = useState("");
  const [formRating, setFormRating] = useState(5);
  const [formTitle, setFormTitle] = useState("");
  const [formComment, setFormComment] = useState("");

  // Thumbnails array
  const thumbnails = [
    product.img,
    detail1,
    detail2,
    detail3
  ];

  const getInitialBrandAndModel = (category) => {
    return resolveDeviceDetails(category);
  };

  useEffect(() => {
    // Reset defaults on product change
    setActiveImg(product.img);
    setColorOption("Pro Edition");
    setQuantity(1);
    
    const { brand, model } = getInitialBrandAndModel(categoryParam);
    setSelectedBrand(brand);
    
    if (brand && brandModelsMap[brand]) {
      const modelsList = brandModelsMap[brand];
      if (modelsList.includes(model)) {
        setSelectedModel(model);
        setIsCustomModel(false);
        setCustomModelText("");
      } else {
        setSelectedModel(model);
        setIsCustomModel(true);
        setCustomModelText(model);
      }
    } else {
      setSelectedModel(model);
      setIsCustomModel(true);
      setCustomModelText(model);
    }
    
    window.scrollTo(0, 0);
  }, [id, product, categoryParam]);

  const handleBrandChange = (brand) => {
    setSelectedBrand(brand);
    setIsCustomModel(false);
    setCustomModelText("");
    if (brand && brandModelsMap[brand] && brandModelsMap[brand].length > 0) {
      setSelectedModel(brandModelsMap[brand][0]);
    } else {
      setSelectedModel("");
    }
  };

  const handleModelChange = (model) => {
    if (model === "Custom") {
      setIsCustomModel(true);
      setSelectedModel("");
    } else {
      setIsCustomModel(false);
      setSelectedModel(model);
    }
  };

  const handleCustomModelTextChange = (text) => {
    setCustomModelText(text);
    setSelectedModel(text);
  };

  const handleQtyChange = (val) => {
    if (quantity + val >= 1) {
      setQuantity(quantity + val);
    }
  };

  const calculateTotalPrice = () => {
    const basePrice = product.price;
    const extra = colorOption === "Pro Edition" ? 400 : 0;
    return (basePrice + extra) * quantity;
  };

  const handleAddToCart = () => {
    if (!selectedBrand) {
      alert("Please select a Device Brand (Important)");
      return;
    }
    if (!selectedModel || selectedModel.trim() === "") {
      alert("Please select or enter a Device Model (Important)");
      return;
    }
    const finalPrice = calculateTotalPrice();
    const added = addToCart(product, quantity, {
      brand: selectedBrand,
      model: selectedModel,
      colorOption,
      type: "accessory"
    });
    if (!added) return;
    setToastMessage(`Added ${quantity}x ${product.title} (${selectedBrand} ${selectedModel} - ${colorOption === "Pro Edition" ? "Pro Edition" : "Standard"}) to cart!`);
    setTimeout(() => {
      setToastMessage("");
    }, 4000);
  };

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!formName || !formTitle || !formComment) {
      alert("Please fill in all fields");
      return;
    }
    const newRev = {
      id: Date.now(),
      name: formName,
      verified: true,
      rating: formRating,
      date: "Just now",
      title: formTitle,
      comment: formComment
    };
    setReviewsList([newRev, ...reviewsList]);
    setWriteReviewOpen(false);
    // Reset form
    setFormName("");
    setFormRating(5);
    setFormTitle("");
    setFormComment("");
  };

  return (
    <div className="spd">
      <Header />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="acp-toast">
          <IoCheckmarkCircle className="acp-toast-icon" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main product details container */}
      <main className="acp-container">
        {/* Breadcrumb */}
        <div className="acp-breadcrumb">
          <Link to="/">Home</Link>
          <span className="acp-bc-sep">/</span>
          <Link to="/accessories">Accessories</Link>
          <span className="acp-bc-sep">/</span>
          <span className="acp-bc-inactive">{product.series}</span>
          <span className="acp-bc-sep">/</span>
          <span className="acp-bc-current">{product.title}</span>
        </div>

        {/* Product Config Section */}
        <section className="acp-core-grid">
          {/* Gallery Column */}
          <div className="acp-gallery-col">
            <div className="acp-main-image-container">
              {product.tag && (
                <span className="acp-main-badge">
                  {product.tag}
                </span>
              )}
              <img src={activeImg} alt={product.title} className="acp-main-img" />
            </div>
            
            <div className="acp-thumb-row">
              {thumbnails.map((t, idx) => (
                <button 
                  key={idx} 
                  className={`acp-thumb-btn ${activeImg === t ? "acp-thumb-active" : ""}`}
                  onClick={() => setActiveImg(t)}
                >
                  <img src={t} alt={`Thumbnail ${idx + 1}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Details & Config Column */}
          <div className="acp-info-col">
            {/* Title & Review Count */}
            <div className="acp-ratings-row">
              <div className="acp-stars">
                {[...Array(5)].map((_, i) => (
                  <IoStar 
                    key={i} 
                    className={i < Math.floor(product.rating) ? "acp-star-filled" : "acp-star-empty"} 
                  />
                ))}
              </div>
              <span className="acp-reviews-count">({product.reviews.toLocaleString()} reviews)</span>
            </div>

            <h1 className="acp-title">{product.title}</h1>
            <div className="acp-price-row">
              <span className="acp-currency">₹</span>
              <span className="acp-price">{(product.price + (colorOption === "Pro Edition" ? 400 : 0)).toLocaleString()}</span>
            </div>

            <p className="acp-description">{product.desc}</p>

            {/* Device Brand & Model Selectors */}
            <div className="acp-config-item">
              <label className="acp-config-label">
                Device Brand <span className="acp-important-star">*</span>
              </label>
              <div className="acp-select-wrapper" style={{ marginTop: '8px' }}>
                <select 
                  className="acp-select"
                  value={selectedBrand}
                  onChange={(e) => handleBrandChange(e.target.value)}
                  required
                >
                  <option value="">-- Please select --</option>
                  {Object.keys(brandModelsMap).map((brand) => (
                    <option key={brand} value={brand}>{brand}</option>
                  ))}
                </select>
                <IoChevronDown className="acp-select-icon" />
              </div>
            </div>

            <div className="acp-config-item">
              <label className="acp-config-label">
                Device Model <span className="acp-important-star">*</span>
              </label>
              <div className="acp-select-wrapper" style={{ marginTop: '8px' }}>
                <select
                  className="acp-select"
                  value={isCustomModel ? "Custom" : selectedModel}
                  onChange={(e) => handleModelChange(e.target.value)}
                  required
                  disabled={!selectedBrand}
                >
                  <option value="">-- Please select --</option>
                  {selectedBrand && brandModelsMap[selectedBrand]?.map((model) => (
                    <option key={model} value={model}>{model}</option>
                  ))}
                  {selectedBrand && <option value="Custom">Other (Specify below)</option>}
                </select>
                <IoChevronDown className="acp-select-icon" />
              </div>
            </div>

            {isCustomModel && (
              <div className="acp-config-item acp-fade-in">
                <label className="acp-config-label">
                  Specify Model <span className="acp-important-star">*</span>
                </label>
                <input
                  type="text"
                  className="acp-device-input"
                  style={{ marginTop: '8px' }}
                  placeholder="e.g. Redmi Note 12 Pro"
                  value={customModelText}
                  onChange={(e) => handleCustomModelTextChange(e.target.value)}
                  required
                />
              </div>
            )}


            {/* Coverage Selector */}
            <div className="acp-config-item">
              <label className="acp-config-label">Select Color / Option</label>
              <div className="acp-coverage-grid">
                <button 
                  className={`acp-coverage-card ${colorOption === "Standard" ? "active" : ""}`}
                  onClick={() => setColorOption("Standard")}
                >
                  <div className="acp-cov-details">
                    <span className="acp-cov-name">Standard</span>
                    <span className="acp-cov-desc">Base model</span>
                  </div>
                  <span className="acp-cov-tick"></span>
                </button>

                <button 
                  className={`acp-coverage-card ${colorOption === "Pro Edition" ? "active" : ""}`}
                  onClick={() => setColorOption("Pro Edition")}
                >
                  <div className="acp-cov-details">
                    <span className="acp-cov-name">Pro Edition</span>
                    <span className="acp-cov-desc">Premium features (+₹400)</span>
                  </div>
                  <span className="acp-cov-tick"></span>
                </button>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="acp-actions-row">
              {/* Qty Selector */}
              <div className="acp-qty-selector">
                <button onClick={() => handleQtyChange(-1)} className="acp-qty-btn">−</button>
                <span className="acp-qty-num">{quantity}</span>
                <button onClick={() => handleQtyChange(1)} className="acp-qty-btn">+</button>
              </div>

              {/* Add to Cart */}
              <button className="acp-add-to-cart-btn" onClick={handleAddToCart}>
                <IoCartOutline className="acp-btn-icon" />
                Add to Cart
              </button>
            </div>

            {/* Trust highlights */}
            <div className="acp-highlights-row">
              <div className="acp-highlight">
                <span className="acp-hl-dot">🚚</span>
                <span>Free shipping over ₹1,599</span>
              </div>
              <div className="acp-highlight">
                <span className="acp-hl-dot">🛡️</span>
                <span>1 Year Warranty</span>
              </div>
            </div>
          </div>
        </section>

        {/* Engineered for Performance Section */}
        <section className="acp-features-section">
          <div className="acp-section-title-wrap text-center">
            <h2>Engineered for Performance</h2>
            <p>Every accessory is crafted from premium materials to enhance your daily tech experience and ensure maximum reliability.</p>
          </div>

          <div className="acp-features-grid">
            <div className="acp-feature-card">
              <div className="acp-feat-icon-box">
                <span className="acp-feat-icon">🎯</span>
              </div>
              <h3>Smart Tech</h3>
              <p>Built with advanced technology to provide optimal performance and efficiency for your devices.</p>
            </div>

            <div className="acp-feature-card">
              <div className="acp-feat-icon-box">
                <span className="acp-feat-icon">🛡️</span>
              </div>
              <h3>Fast & Reliable</h3>
              <p>Engineered for speed, durability, and reliability to keep you connected throughout the day.</p>
            </div>

            <div className="acp-feature-card">
              <div className="acp-feat-icon-box">
                <span className="acp-feat-icon">🫧</span>
              </div>
              <h3>Durable Build</h3>
              <p>Constructed from premium, wear-resistant materials designed to withstand the rigors of daily use.</p>
            </div>

            <div className="acp-feature-card">
              <div className="acp-feat-icon-box">
                <span className="acp-feat-icon">✨</span>
              </div>
              <h3>Universal</h3>
              <p>Universally compatible with a wide range of devices, offering versatile connectivity options.</p>
            </div>
          </div>
        </section>

        {/* Premium 3M Vinyl Section */}
        <section className="acp-material-section">
          <div className="acp-material-grid">
            <div className="acp-material-text">
              <h2>Premium Build Quality</h2>
              <p>We do not compromise on materials. Our Matte Black skins are exclusively crafted from authentic 3M™ vinyl, globally recognized as the gold standard in the industry.</p>
              
              <ul className="acp-material-list">
                <li>
                  <IoCheckmarkCircle className="acp-check-icon" />
                  <span>High-quality braided cables and reinforced stress points</span>
                </li>
                <li>
                  <IoCheckmarkCircle className="acp-check-icon" />
                  <span>Advanced thermal management for fast charging</span>
                </li>
                <li>
                  <IoCheckmarkCircle className="acp-check-icon" />
                  <span>Rigorous safety certifications for peace of mind</span>
                </li>
              </ul>
            </div>
            
            <div className="acp-material-media">
              <img src={activeImg} alt="Textured 3M Material Close-up" />
            </div>
          </div>
        </section>

        {/* Customer Reviews Section */}
        <section className="acp-reviews-section">
          <div className="acp-reviews-header">
            <h2>Customer Reviews</h2>
            <button className="acp-write-review-btn" onClick={() => setWriteReviewOpen(!writeReviewOpen)}>
              Write a Review
            </button>
          </div>

          {/* Write Review Modal/Form */}
          {writeReviewOpen && (
            <form onSubmit={handleAddReview} className="acp-review-form">
              <h3>Write a Review</h3>
              
              <div className="acp-form-row">
                <div className="acp-form-group">
                  <label>Your Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. John Doe" 
                    value={formName} 
                    onChange={(e) => setFormName(e.target.value)} 
                    required 
                  />
                </div>
                
                <div className="acp-form-group">
                  <label>Rating</label>
                  <select value={formRating} onChange={(e) => setFormRating(Number(e.target.value))}>
                    <option value="5">5 Stars</option>
                    <option value="4">4 Stars</option>
                    <option value="3">3 Stars</option>
                    <option value="2">2 Stars</option>
                    <option value="1">1 Star</option>
                  </select>
                </div>
              </div>

              <div className="acp-form-group">
                <label>Review Title</label>
                <input 
                  type="text" 
                  placeholder="e.g. Absolute Game Changer!" 
                  value={formTitle} 
                  onChange={(e) => setFormTitle(e.target.value)} 
                  required 
                />
              </div>

              <div className="acp-form-group">
                <label>Review Details</label>
                <textarea 
                  rows="4" 
                  placeholder="Share your experience with this skin..." 
                  value={formComment} 
                  onChange={(e) => setFormComment(e.target.value)} 
                  required 
                />
              </div>

              <div className="acp-form-actions">
                <button type="submit" className="acp-btn-submit">Submit Review</button>
                <button type="button" className="acp-btn-cancel" onClick={() => setWriteReviewOpen(false)}>Cancel</button>
              </div>
            </form>
          )}

          <div className="acp-reviews-layout">
            {/* Left Column: Breakdown */}
            <div className="acp-reviews-summary">
              <div className="acp-avg-box">
                <span className="acp-avg-num">{product.rating}</span>
                <div className="acp-avg-stars">
                  {[...Array(5)].map((_, i) => (
                    <IoStar key={i} className="acp-star-filled" />
                  ))}
                </div>
                <span className="acp-avg-label">Based on 175 reviews</span>
              </div>

              <div className="acp-ratings-bars">
                {[
                  { star: 5, pct: 73 },
                  { star: 4, pct: 18 },
                  { star: 3, pct: 5 },
                  { star: 2, pct: 3 },
                  { star: 1, pct: 1 }
                ].map((b) => (
                  <div className="acp-bar-row" key={b.star}>
                    <span className="acp-bar-num">{b.star}</span>
                    <IoStar className="acp-bar-star" />
                    <div className="acp-bar-track">
                      <div className="acp-bar-fill" style={{ width: `${b.pct}%` }} />
                    </div>
                    <span className="acp-bar-pct">{b.pct}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Review list */}
            <div className="acp-reviews-list">
              {reviewsList.map((rev) => (
                <div className="acp-review-card" key={rev.id}>
                  <div className="acp-rev-header">
                    <div className="acp-rev-stars">
                      {[...Array(5)].map((_, i) => (
                        <IoStar key={i} className={i < rev.rating ? "acp-star-filled" : "acp-star-empty"} />
                      ))}
                    </div>
                    <span className="acp-rev-date">{rev.date}</span>
                  </div>
                  
                  <h4 className="acp-rev-title">{rev.title}</h4>
                  <p className="acp-rev-comment">{rev.comment}</p>
                  
                  <div className="acp-rev-user">
                    <div className="acp-rev-avatar">{rev.name.charAt(0)}</div>
                    <div>
                      <span className="acp-rev-name">{rev.name}</span>
                      {rev.verified && (
                        <span className="acp-verified-badge">
                          ✓ Verified Buyer
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              
              <button className="acp-more-reviews-link" onClick={() => alert("Showing all 88 reviews... (Mock logic)")}>
                Read all 88 reviews
              </button>
            </div>
          </div>
        </section>

        {/* Similar Products Section */}
        <section className="acp-shelf-section">
          <div className="acp-shelf-header">
            <h2>Similar Products</h2>
            <Link to="/accessories" className="acp-view-all">View All Accessories →</Link>
          </div>
          
          <div className="acp-shelf-grid">
            {similarAccessories.map((p) => (
              <div className="acp-shelf-card" key={p.id} onClick={() => navigate(`/accessories/${p.id}?category=${categoryParam}`)}>
                <div className="acp-shelf-media">
                  {p.tag && <span className="acp-shelf-tag">{p.tag}</span>}
                  <img src={p.img} alt={p.title} />
                </div>
                <div className="acp-shelf-body">
                  <div className="acp-shelf-stars">★★★★★ <span>({p.reviews})</span></div>
                  <h3>{p.title}</h3>
                  <div className="acp-shelf-price">{p.price}</div>
                  <button className="acp-shelf-btn" onClick={(e) => { 
                    e.stopPropagation(); 
                    addToCart({ ...p, price: p.price.replace(/[^\d]/g, "") }, 1, { type: 'skin', brand: selectedBrand, model: selectedModel, colorOption: 'standard' });
                    setToastMessage(`Added ${p.title} to cart!`);
                    setTimeout(() => setToastMessage(""), 3000);
                  }}>
                    <IoCartOutline /> Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Best Sellers Section */}
        <section className="acp-shelf-section">
          <div className="acp-shelf-header">
            <h2>Best Sellers</h2>
            <Link to="/cases" className="acp-view-all">View All Cases →</Link>
          </div>

          <div className="acp-shelf-grid">
            {bestSellers.map((p) => (
              <div className="acp-shelf-card" key={p.id} onClick={() => alert(`Navigating to case detail for ${p.title}`)}>
                <div className="acp-shelf-media">
                  <img src={p.img} alt={p.title} />
                </div>
                <div className="acp-shelf-body">
                  <div className="acp-shelf-stars">★★★★★ <span>({p.reviews})</span></div>
                  <h3>{p.title}</h3>
                  <div className="acp-shelf-price">{p.price}</div>
                  <button className="acp-shelf-btn" onClick={(e) => { 
                    e.stopPropagation(); 
                    addToCart({ ...p, price: p.price.replace(/[^\d]/g, "") }, 1, { type: 'case', brand: 'Apple', model: 'iPhone 15 Pro' });
                    setToastMessage(`Added ${p.title} to cart!`);
                    setTimeout(() => setToastMessage(""), 3000);
                  }}>
                    <IoCartOutline /> Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="acp-footer">
        <div className="acp-footer-container acp-footer-inner">
          <div className="acp-footer-brand">
            <img src="/src/assets/logo.png" alt="IM Logo" className="acp-logo-img" style={{ height: '40px', marginBottom: '16px' }} />
            <p>Premium tech customization and protection. Designed with precision, built for aesthetics.</p>
            <div className="acp-socials">
              <a href="#">𝕏</a>
              <a href="#">ⓘ</a>
              <a href="#">▶</a>
            </div>
          </div>
          <div className="acp-footer-col">
            <h5>Shop</h5>
            <Link to="/accessories">All Accessories</Link>
            <Link to="/cases">All Cases</Link>
            <Link to="/stickers">All Stickers</Link>
            <a href="/#customize">Customize</a>
            <a href="/#track">Track Order</a>
          </div>
          <div className="acp-footer-col">
            <h5>Support</h5>
            <a href="#">Help Center</a>
            <a href="#">Track Order</a>
            <a href="#">Returns</a>
            <a href="#">Installation Guides</a>
            <a href="#">Contact Us</a>
          </div>
          <div className="acp-footer-col">
            <h5>Company</h5>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
        <div className="acp-footer-container acp-footer-bottom">
          <span>© 2026 GadgetWrap. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
