import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { 
  IoSearch, IoPersonCircle, IoCart, IoChevronUp, IoChevronDown, 
  IoStar, IoCartOutline, IoCheckmarkCircle, IoArrowBack, 
  IoShareOutline, IoHeartOutline, IoChevronForwardOutline 
} from "react-icons/io5";
import Header from "../../components/Header";
import { useCart } from "../../context/CartContext";
import "./skinspage.css";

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
const detailTexture = "https://i.pinimg.com/736x/e4/38/03/e43803bb1d25510695b5c8b64d970832.jpg"; // high-res vinyl detail

const productsDb = {
  "1": {
    id: 1,
    title: "iPhone 15 Pro - Seafoam Green Skin",
    price: 1499,
    img: seafoamSkin,
    rating: 4.6,
    reviews: 712,
    tag: "NEW",
    desc: "A calming pastel green wrap that brings a soft, organic aesthetic to your iPhone. Crafted with premium 3M vinyl for a flawless, textured finish.",
    series: "iPhone Series",
    deviceType: "Mobile"
  },
  "2": {
    id: 2,
    title: "Matte Black Skin",
    price: 1499,
    img: matteBlack,
    rating: 4.8,
    reviews: 7345,
    tag: "BESTSELLER",
    desc: "A stealthy, light-absorbing finish that transforms your device. Engineered with premium 3M vinyl, the Matte Black skin offers zero bulk, ultimate scratch protection, and an ultra-industrial muted aesthetic.",
    series: "iPhone Series",
    deviceType: "Mobile"
  },
  "3": {
    id: 3,
    title: "Pixel 8 Pro - Coral Matte Skin",
    price: 1299,
    img: coralMatte,
    rating: 4.5,
    reviews: 88,
    desc: "A warm, energetic matte shade that stands out. Provides superior grip and scratch resistance without compromising the Pixel's original thin silhouette.",
    series: "Pixel Series",
    deviceType: "Mobile"
  },
  "4": {
    id: 4,
    title: "MacBook Pro 16\" - Mahogany Wood Skin",
    price: 2699,
    img: mahoganyWood,
    rating: 4.8,
    reviews: 312,
    desc: "A warm, natural wood grain finish that adds an elegant organic touch. Recreates the feel and warmth of premium mahogany wood wraps.",
    series: "MacBook Series",
    deviceType: "Laptop"
  },
  "5": {
    id: 5,
    title: "Sony A7IV - Brushed Titanium Skin",
    price: 1899,
    img: titanium,
    rating: 4.7,
    reviews: 154,
    desc: "A refined, linear brushed metallic wrap that mimics the feel of pure titanium. Sleek, modern, and incredibly durable.",
    series: "Sony Series",
    deviceType: "Camera- Body & Lens"
  },
  "6": {
    id: 6,
    title: "PS5 - Cyberpunk Crimson Skin",
    price: 2499,
    img: coralMatte,
    rating: 4.9,
    reviews: 420,
    desc: "An aggressive, cyber-infused crimson finish that elevates your gaming console. Offers flawless heat ventilation and maximum scratch resistance.",
    series: "PlayStation Series",
    deviceType: "Gaming Console"
  },
  "7": {
    id: 7,
    title: "GoPro Hero 12 - Stealth Black Skin",
    price: 999,
    img: matteBlack,
    rating: 4.4,
    reviews: 68,
    desc: "A rugged, waterproof-tested matte black wrap for your GoPro. Provides extra grip during extreme shoots and protects the body from impacts.",
    series: "GoPro Series",
    deviceType: "GoPro"
  },
  "8": {
    id: 8,
    title: "AirPods Pro 2 - Clear Matte Skin",
    price: 799,
    img: clearMatte,
    rating: 4.6,
    reviews: 198,
    desc: "A translucent, frosted matte layer that preserves the AirPods Pro charging case while adding a premium soft-touch texture.",
    series: "AirPods Series",
    deviceType: "Buds"
  },
  "9": {
    id: 9,
    title: "Tesla Model Y - Carbon Key Skin",
    price: 699,
    img: carbonFiber,
    rating: 4.5,
    reviews: 74,
    desc: "A high-performance carbon fiber keycard wrap for your Tesla. Scratch-proof, fade-resistant, and styled to match performance trims.",
    series: "Tesla Series",
    deviceType: "Car Keys"
  },
  "10": {
    id: 10,
    title: "Anker 65W Charger - Retro Skin",
    price: 599,
    img: honeycomb,
    rating: 4.3,
    reviews: 52,
    desc: "A geometric honeycomb pattern for your Anker fast charger. Provides heat dissipation assistance and stylistic desktop integration.",
    series: "Anker Series",
    deviceType: "Chargers"
  },
  "11": {
    id: 11,
    title: "DJI Mini 4 Pro - Sunset Skin",
    price: 1999,
    img: coralMatte,
    rating: 4.7,
    reviews: 89,
    desc: "A warm sunset-orange wrap for your drone, maximizing visibility in the sky while defending body arms from dust and brush scratches.",
    series: "DJI Series",
    deviceType: "Drone"
  },
  "12": {
    id: 12,
    title: "DJI Osmo Mobile 6 - Cement Skin",
    price: 1199,
    img: concrete,
    rating: 4.5,
    reviews: 43,
    desc: "An architectural cement-gray skin designed for daily gimbal handling. Textured for sweat-resistance and scratch defense.",
    series: "DJI Series",
    deviceType: "Gimbal"
  },
  "13": {
    id: 13,
    title: "Godox V1 Flash - Matte Black Skin",
    price: 899,
    img: matteBlack,
    rating: 4.2,
    reviews: 31,
    desc: "A premium matte black styling wrap for your professional flash unit. Anti-glare and scratch-proof.",
    series: "Godox Series",
    deviceType: "Flash"
  },
  "14": {
    id: 14,
    title: "Nothing Phone (2) - Clear Skin",
    price: 1299,
    img: clearMatte,
    rating: 4.6,
    reviews: 178,
    desc: "A translucent, frosted matte layer that preserves the Nothing Phone's glyphs while adding a premium soft-touch texture.",
    series: "Nothing Series",
    deviceType: "Mobile"
  },
  "15": {
    id: 15,
    title: "MacBook Air M2 - Carbon Fiber Skin",
    price: 2499,
    img: carbonFiber,
    rating: 4.7,
    reviews: 215,
    desc: "A deep, high-tech carbon texture that catches the light. Gives your MacBook Air an aggressive, premium-motorsport texture.",
    series: "MacBook Series",
    deviceType: "Laptop"
  },
  "16": {
    id: 16,
    title: "Nintendo Switch - Joycon Pastel Skin",
    price: 1399,
    img: seafoamSkin,
    rating: 4.5,
    reviews: 124,
    desc: "Soft pastel seafoam wrap for your Nintendo Switch. Re-imagines the console with a clean, relaxing style.",
    series: "Nintendo Series",
    deviceType: "Gaming Console"
  },
  "17": {
    id: 17,
    title: "Sony WF-1000XM5 - Clear Gold Skin",
    price: 899,
    img: clearMatte,
    rating: 4.4,
    reviews: 58,
    desc: "Frosted gold translucent skin for your Sony wireless earbud case.",
    series: "Sony Series",
    deviceType: "Buds"
  },
  "18": {
    id: 18,
    title: "iPhone 14 - Honeycomb Pattern",
    price: 1299,
    img: honeycomb,
    rating: 4.5,
    reviews: 289,
    desc: "A technical geometric pattern with structural depth. Offers a highly tactile grip and premium design styling.",
    series: "iPhone Series",
    deviceType: "Mobile"
  }
};

const similarSkins = [
  { id: 1, title: "iPhone 15 Pro - Seafoam Green Skin", price: "₹1,499", img: seafoamSkin, rating: 4.6, reviews: 712, tag: "NEW" },
  { id: 5, title: "MacBook Air M2 - Peanut Wood Skin", price: "₹2,499", img: mahoganyWood, rating: 4.3, reviews: 312 },
  { id: 8, title: "iPad Air 5 - Abstract Mint Skin", price: "₹1,999", img: clearMatte, rating: 4.5, reviews: 142 },
  { id: 9, title: "Sony XVV - Matte Black Skin", price: "₹1,299", img: titanium, rating: 4.2, reviews: 88 }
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

const deviceBrandsAndModels = {
  "Mobile": {
    "Apple": ["iPhone 15 Pro Max", "iPhone 15 Pro", "iPhone 15", "iPhone 14 Pro Max", "iPhone 14", "iPhone 13"],
    "Samsung": ["Galaxy S24 Ultra", "Galaxy S24+", "Galaxy S24", "Galaxy S23 Ultra", "Galaxy Z Fold 5", "Galaxy Z Flip 5"],
    "Google": ["Pixel 8 Pro", "Pixel 8", "Pixel 7 Pro", "Pixel 7a"],
    "OnePlus": ["OnePlus 12", "OnePlus 12R", "OnePlus 11"],
    "Xiaomi": ["Xiaomi 14 Ultra", "Xiaomi 14"],
    "Vivo": ["Vivo X100 Pro", "Vivo V30 Pro", "Vivo Y33t"]
  },
  "Laptop": {
    "Apple": ["MacBook Pro 16\"", "MacBook Pro 14\"", "MacBook Air M2 (13-inch)"],
    "Dell": ["XPS 15", "XPS 13"],
    "Lenovo": ["ThinkPad X1 Carbon", "Legion Pro 7i"]
  },
  "Camera- Body & Lens": {
    "Sony": ["Sony A7IV", "Sony FE 24-70mm f/2.8 GM II"],
    "Canon": ["Canon EOS R5", "Canon RF 24-70mm f/2.8L"]
  },
  "Gaming Console": {
    "Sony": ["PlayStation 5 (Disc)", "PlayStation 5 Slim", "PlayStation 4 Pro"],
    "Microsoft": ["Xbox Series X", "Xbox Series S"],
    "Nintendo": ["Nintendo Switch OLED", "Nintendo Switch"]
  },
  "GoPro": {
    "GoPro": ["GoPro Hero 12 Black", "GoPro Hero 11 Black"]
  },
  "Buds": {
    "Apple": ["AirPods Pro 2", "AirPods Max"],
    "Sony": ["WF-1000XM5", "WH-1000XM4"]
  },
  "Car Keys": {
    "Tesla": ["Model Y Keycard", "Model 3 Keycard"]
  },
  "Chargers": {
    "Anker": ["Anker Prime 65W GaN", "Anker Nano II 30W"],
    "Apple": ["Apple 20W USB-C"]
  },
  "Drone": {
    "DJI": ["DJI Mini 4 Pro", "DJI Air 3"]
  },
  "Gimbal": {
    "DJI": ["DJI Osmo Mobile 6", "DJI Pocket 3"]
  },
  "Flash": {
    "Godox": ["Godox V1 Flash", "Godox V860III"]
  }
};

export default function SkinDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  // Default to Matte Black (id 2) if not found
  const product = productsDb[id] || productsDb["2"];
  
  // States
  const [activeImg, setActiveImg] = useState(product.img);
  const [coverage, setCoverage] = useState("full"); // standard or full
  const [quantity, setQuantity] = useState(1);
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedModel, setSelectedModel] = useState("");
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

  const getInitialBrandAndModel = (prod) => {
    const devType = prod.deviceType || "Mobile";
    const brandsForDevice = deviceBrandsAndModels[devType] || deviceBrandsAndModels["Mobile"];
    const brandNames = Object.keys(brandsForDevice);
    
    let brand = brandNames[0];
    for (const b of brandNames) {
      if (prod.title.toLowerCase().includes(b.toLowerCase()) || 
          (b === "Apple" && prod.title.toLowerCase().includes("iphone")) ||
          (b === "Apple" && prod.title.toLowerCase().includes("macbook")) ||
          (b === "Sony" && prod.title.toLowerCase().includes("ps5"))) {
        brand = b;
        break;
      }
    }
    
    const models = brandsForDevice[brand] || [];
    let model = models[0] || "";
    for (const m of models) {
      if (prod.title.toLowerCase().includes(m.toLowerCase()) || 
          (prod.title.toLowerCase().includes("iphone 15 pro") && m === "iPhone 15 Pro") ||
          (prod.title.toLowerCase().includes("iphone 14") && m === "iPhone 14") ||
          (prod.title.toLowerCase().includes("iphone 13") && m === "iPhone 13") ||
          (prod.title.toLowerCase().includes("y33t") && m === "Vivo Y33t")) {
        model = m;
        break;
      }
    }
    
    return { brand, model };
  };

  useEffect(() => {
    // Reset defaults on product change
    setActiveImg(product.img);
    setCoverage("full");
    setQuantity(1);
    
    const { brand, model } = getInitialBrandAndModel(product);
    setSelectedBrand(brand);
    setSelectedModel(model);
    
    window.scrollTo(0, 0);
  }, [id, product]);

  const handleBrandChange = (brandName) => {
    setSelectedBrand(brandName);
    const devType = product.deviceType || "Mobile";
    const brandsForDevice = deviceBrandsAndModels[devType] || deviceBrandsAndModels["Mobile"];
    const models = brandsForDevice[brandName] || [];
    setSelectedModel(models[0] || "");
  };

  const handleQtyChange = (val) => {
    if (quantity + val >= 1) {
      setQuantity(quantity + val);
    }
  };

  const calculateTotalPrice = () => {
    const basePrice = product.price;
    const extra = coverage === "full" ? 400 : 0;
    return (basePrice + extra) * quantity;
  };

  const handleAddToCart = () => {
    const finalPrice = calculateTotalPrice();
    addToCart(product, quantity, {
      brand: selectedBrand,
      model: selectedModel,
      coverage,
      type: "skin"
    });
    setToastMessage(`Added ${quantity}x ${product.title} (${selectedBrand} ${selectedModel} - ${coverage === "full" ? "Full Wrap" : "Standard"}) to cart!`);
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
        <div className="spd-toast">
          <IoCheckmarkCircle className="spd-toast-icon" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main product details container */}
      <main className="spd-container">
        {/* Breadcrumb */}
        <div className="spd-breadcrumb">
          <Link to="/">Home</Link>
          <span className="spd-bc-sep">/</span>
          <Link to="/skins">Skins</Link>
          <span className="spd-bc-sep">/</span>
          <span className="spd-bc-inactive">{product.series}</span>
          <span className="spd-bc-sep">/</span>
          <span className="spd-bc-current">{product.title}</span>
        </div>

        {/* Product Config Section */}
        <section className="spd-core-grid">
          {/* Gallery Column */}
          <div className="spd-gallery-col">
            <div className="spd-main-image-container">
              {product.tag && (
                <span className="spd-main-badge">
                  {product.tag}
                </span>
              )}
              <img src={activeImg} alt={product.title} className="spd-main-img" />
            </div>
            
            <div className="spd-thumb-row">
              {thumbnails.map((t, idx) => (
                <button 
                  key={idx} 
                  className={`spd-thumb-btn ${activeImg === t ? "spd-thumb-active" : ""}`}
                  onClick={() => setActiveImg(t)}
                >
                  <img src={t} alt={`Thumbnail ${idx + 1}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Details & Config Column */}
          <div className="spd-info-col">
            {/* Title & Review Count */}
            <div className="spd-ratings-row">
              <div className="spd-stars">
                {[...Array(5)].map((_, i) => (
                  <IoStar 
                    key={i} 
                    className={i < Math.floor(product.rating) ? "spd-star-filled" : "spd-star-empty"} 
                  />
                ))}
              </div>
              <span className="spd-reviews-count">({product.reviews.toLocaleString()} reviews)</span>
            </div>

            <h1 className="spd-title">{product.title}</h1>
            <div className="spd-price-row">
              <span className="spd-currency">₹</span>
              <span className="spd-price">{(product.price + (coverage === "full" ? 400 : 0)).toLocaleString()}</span>
            </div>

            <p className="spd-description">{product.desc}</p>

            {/* Device Selector */}
            {(() => {
              const devType = product.deviceType || "Mobile";
              const brandsForDevice = deviceBrandsAndModels[devType] || deviceBrandsAndModels["Mobile"];
              const brandNames = Object.keys(brandsForDevice);
              const modelsForSelectedBrand = brandsForDevice[selectedBrand] || [];
              return (
                <>
                  {/* Brand Selector */}
                  <div className="spd-config-item" style={{ marginBottom: '16px' }}>
                    <div className="spd-config-header">
                      <label className="spd-config-label">Select Brand</label>
                    </div>
                    <div className="spd-select-wrapper">
                      <select 
                        value={selectedBrand} 
                        onChange={(e) => handleBrandChange(e.target.value)}
                        className="spd-select"
                      >
                        {brandNames.map((b) => (
                          <option key={b} value={b}>{b}</option>
                        ))}
                      </select>
                      <IoChevronDown className="spd-select-icon" />
                    </div>
                  </div>

                  {/* Model Selector */}
                  <div className="spd-config-item">
                    <div className="spd-config-header">
                      <label className="spd-config-label">Select Model</label>
                      <a href="#find-device" className="spd-find-link" onClick={(e) => { e.preventDefault(); alert("Find device guide coming soon!"); }}>Find my device</a>
                    </div>
                    <div className="spd-select-wrapper">
                      <select 
                        value={selectedModel} 
                        onChange={(e) => setSelectedModel(e.target.value)}
                        className="spd-select"
                      >
                        {modelsForSelectedBrand.map((m) => (
                          <option key={m} value={m}>{m}</option>
                        ))}
                      </select>
                      <IoChevronDown className="spd-select-icon" />
                    </div>
                  </div>
                </>
              );
            })()}

            {/* Coverage Selector */}
            <div className="spd-config-item">
              <label className="spd-config-label">Select Coverage</label>
              <div className="spd-coverage-grid">
                <button 
                  className={`spd-coverage-card ${coverage === "standard" ? "active" : ""}`}
                  onClick={() => setCoverage("standard")}
                >
                  <div className="spd-cov-details">
                    <span className="spd-cov-name">Standard</span>
                    <span className="spd-cov-desc">Back only</span>
                  </div>
                  <span className="spd-cov-tick"></span>
                </button>

                <button 
                  className={`spd-coverage-card ${coverage === "full" ? "active" : ""}`}
                  onClick={() => setCoverage("full")}
                >
                  <div className="spd-cov-details">
                    <span className="spd-cov-name">Full Wrap</span>
                    <span className="spd-cov-desc">Back + Sides (+₹400)</span>
                  </div>
                  <span className="spd-cov-tick"></span>
                </button>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="spd-actions-row">
              {/* Qty Selector */}
              <div className="spd-qty-selector">
                <button onClick={() => handleQtyChange(-1)} className="spd-qty-btn">−</button>
                <span className="spd-qty-num">{quantity}</span>
                <button onClick={() => handleQtyChange(1)} className="spd-qty-btn">+</button>
              </div>

              {/* Add to Cart */}
              <button className="spd-add-to-cart-btn" onClick={handleAddToCart}>
                <IoCartOutline className="spd-btn-icon" />
                Add to Cart
              </button>
            </div>

            {/* Trust highlights */}
            <div className="spd-highlights-row">
              <div className="spd-highlight">
                <span className="spd-hl-dot">🚚</span>
                <span>Free shipping over ₹1,599</span>
              </div>
              <div className="spd-highlight">
                <span className="spd-hl-dot">🛡️</span>
                <span>1 Year Warranty</span>
              </div>
            </div>
          </div>
        </section>

        {/* Engineered to Perfection Section */}
        <section className="spd-features-section">
          <div className="spd-section-title-wrap text-center">
            <h2>Engineered to Perfection</h2>
            <p>Every skin is meticulously crafted to fit your device flawlessly, offering unparalleled protection without the bulk.</p>
          </div>

          <div className="spd-features-grid">
            <div className="spd-feature-card">
              <div className="spd-feat-icon-box">
                <span className="spd-feat-icon">🎯</span>
              </div>
              <h3>Zero Bulk</h3>
              <p>At just 0.23mm thick, it adds minimal thickness while maintaining the original feel of your device.</p>
            </div>

            <div className="spd-feature-card">
              <div className="spd-feat-icon-box">
                <span className="spd-feat-icon">🛡️</span>
              </div>
              <h3>Scratch Protection</h3>
              <p>Defends your device against everyday wear and tear, keeping it looking pristine.</p>
            </div>

            <div className="spd-feature-card">
              <div className="spd-feat-icon-box">
                <span className="spd-feat-icon">🫧</span>
              </div>
              <h3>Bubble-Free</h3>
              <p>Advanced air release technology makes installation simple and foolproof.</p>
            </div>

            <div className="spd-feature-card">
              <div className="spd-feat-icon-box">
                <span className="spd-feat-icon">✨</span>
              </div>
              <h3>No Residue</h3>
              <p>Removes cleanly without leaving any sticky adhesive behind.</p>
            </div>
          </div>
        </section>

        {/* Premium 3M Vinyl Section */}
        <section className="spd-material-section">
          <div className="spd-material-grid">
            <div className="spd-material-text">
              <h2>Premium 3M™ Vinyl</h2>
              <p>We do not compromise on materials. Our Matte Black skins are exclusively crafted from authentic 3M™ vinyl, globally recognized as the gold standard in the industry.</p>
              
              <ul className="spd-material-list">
                <li>
                  <IoCheckmarkCircle className="spd-check-icon" />
                  <span>Micro-textured matte finish for enhanced grip</span>
                </li>
                <li>
                  <IoCheckmarkCircle className="spd-check-icon" />
                  <span>Patented Controltac™ technology for easy positioning</span>
                </li>
                <li>
                  <IoCheckmarkCircle className="spd-check-icon" />
                  <span>Comply™ adhesive for air-channel release</span>
                </li>
              </ul>
            </div>
            
            <div className="spd-material-media">
              <img src={detailTexture} alt="Textured 3M Material Close-up" />
            </div>
          </div>
        </section>

        {/* Customer Reviews Section */}
        <section className="spd-reviews-section">
          <div className="spd-reviews-header">
            <h2>Customer Reviews</h2>
            <button className="spd-write-review-btn" onClick={() => setWriteReviewOpen(!writeReviewOpen)}>
              Write a Review
            </button>
          </div>

          {/* Write Review Modal/Form */}
          {writeReviewOpen && (
            <form onSubmit={handleAddReview} className="spd-review-form">
              <h3>Write a Review</h3>
              
              <div className="spd-form-row">
                <div className="spd-form-group">
                  <label>Your Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. John Doe" 
                    value={formName} 
                    onChange={(e) => setFormName(e.target.value)} 
                    required 
                  />
                </div>
                
                <div className="spd-form-group">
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

              <div className="spd-form-group">
                <label>Review Title</label>
                <input 
                  type="text" 
                  placeholder="e.g. Absolute Game Changer!" 
                  value={formTitle} 
                  onChange={(e) => setFormTitle(e.target.value)} 
                  required 
                />
              </div>

              <div className="spd-form-group">
                <label>Review Details</label>
                <textarea 
                  rows="4" 
                  placeholder="Share your experience with this skin..." 
                  value={formComment} 
                  onChange={(e) => setFormComment(e.target.value)} 
                  required 
                />
              </div>

              <div className="spd-form-actions">
                <button type="submit" className="spd-btn-submit">Submit Review</button>
                <button type="button" className="spd-btn-cancel" onClick={() => setWriteReviewOpen(false)}>Cancel</button>
              </div>
            </form>
          )}

          <div className="spd-reviews-layout">
            {/* Left Column: Breakdown */}
            <div className="spd-reviews-summary">
              <div className="spd-avg-box">
                <span className="spd-avg-num">{product.rating}</span>
                <div className="spd-avg-stars">
                  {[...Array(5)].map((_, i) => (
                    <IoStar key={i} className="spd-star-filled" />
                  ))}
                </div>
                <span className="spd-avg-label">Based on 175 reviews</span>
              </div>

              <div className="spd-ratings-bars">
                {[
                  { star: 5, pct: 73 },
                  { star: 4, pct: 18 },
                  { star: 3, pct: 5 },
                  { star: 2, pct: 3 },
                  { star: 1, pct: 1 }
                ].map((b) => (
                  <div className="spd-bar-row" key={b.star}>
                    <span className="spd-bar-num">{b.star}</span>
                    <IoStar className="spd-bar-star" />
                    <div className="spd-bar-track">
                      <div className="spd-bar-fill" style={{ width: `${b.pct}%` }} />
                    </div>
                    <span className="spd-bar-pct">{b.pct}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Review list */}
            <div className="spd-reviews-list">
              {reviewsList.map((rev) => (
                <div className="spd-review-card" key={rev.id}>
                  <div className="spd-rev-header">
                    <div className="spd-rev-stars">
                      {[...Array(5)].map((_, i) => (
                        <IoStar key={i} className={i < rev.rating ? "spd-star-filled" : "spd-star-empty"} />
                      ))}
                    </div>
                    <span className="spd-rev-date">{rev.date}</span>
                  </div>
                  
                  <h4 className="spd-rev-title">{rev.title}</h4>
                  <p className="spd-rev-comment">{rev.comment}</p>
                  
                  <div className="spd-rev-user">
                    <div className="spd-rev-avatar">{rev.name.charAt(0)}</div>
                    <div>
                      <span className="spd-rev-name">{rev.name}</span>
                      {rev.verified && (
                        <span className="spd-verified-badge">
                          ✓ Verified Buyer
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              
              <button className="spd-more-reviews-link" onClick={() => alert("Showing all 88 reviews... (Mock logic)")}>
                Read all 88 reviews
              </button>
            </div>
          </div>
        </section>

        {/* Similar Products Section */}
        <section className="spd-shelf-section">
          <div className="spd-shelf-header">
            <h2>Similar Products</h2>
            <Link to="/skins" className="spd-view-all">View All Skins →</Link>
          </div>
          
          <div className="spd-shelf-grid">
            {similarSkins.map((p) => (
              <div className="spd-shelf-card" key={p.id} onClick={() => navigate(`/skins/${p.id}`)}>
                <div className="spd-shelf-media">
                  {p.tag && <span className="spd-shelf-tag">{p.tag}</span>}
                  <img src={p.img} alt={p.title} />
                </div>
                <div className="spd-shelf-body">
                  <div className="spd-shelf-stars">★★★★★ <span>({p.reviews})</span></div>
                  <h3>{p.title}</h3>
                  <div className="spd-shelf-price">{p.price}</div>
                  <button className="spd-shelf-btn" onClick={(e) => { 
                    e.stopPropagation(); 
                    addToCart({ ...p, price: p.price.replace(/[^\d]/g, "") }, 1, { type: 'skin', brand: 'Apple', model: 'iPhone 15 Pro', coverage: 'standard' });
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
        <section className="spd-shelf-section">
          <div className="spd-shelf-header">
            <h2>Best Sellers</h2>
            <Link to="/cases" className="spd-view-all">View All Cases →</Link>
          </div>

          <div className="spd-shelf-grid">
            {bestSellers.map((p) => (
              <div className="spd-shelf-card" key={p.id} onClick={() => alert(`Navigating to case detail for ${p.title}`)}>
                <div className="spd-shelf-media">
                  <img src={p.img} alt={p.title} />
                </div>
                <div className="spd-shelf-body">
                  <div className="spd-shelf-stars">★★★★★ <span>({p.reviews})</span></div>
                  <h3>{p.title}</h3>
                  <div className="spd-shelf-price">{p.price}</div>
                  <button className="spd-shelf-btn" onClick={(e) => { 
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
      <footer className="spd-footer">
        <div className="spd-footer-container spd-footer-inner">
          <div className="spd-footer-brand">
            <img src="/src/assets/logo.png" alt="IM Logo" className="spd-logo-img" style={{ height: '40px', marginBottom: '16px' }} />
            <p>Premium tech customization and protection. Designed with precision, built for aesthetics.</p>
            <div className="spd-socials">
              <a href="#">𝕏</a>
              <a href="#">ⓘ</a>
              <a href="#">▶</a>
            </div>
          </div>
          <div className="spd-footer-col">
            <h5>Shop</h5>
            <Link to="/skins">All Skins</Link>
            <Link to="/cases">All Cases</Link>
            <Link to="/stickers">All Stickers</Link>
            <a href="/#customize">Customize</a>
            <a href="/#track">Track Order</a>
          </div>
          <div className="spd-footer-col">
            <h5>Support</h5>
            <a href="#">Help Center</a>
            <a href="#">Track Order</a>
            <a href="#">Returns</a>
            <a href="#">Installation Guides</a>
            <a href="#">Contact Us</a>
          </div>
          <div className="spd-footer-col">
            <h5>Company</h5>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
        <div className="spd-footer-container spd-footer-bottom">
          <span>© 2026 GadgetWrap. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
