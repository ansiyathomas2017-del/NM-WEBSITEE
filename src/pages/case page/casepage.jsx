import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { 
  IoStar, IoCartOutline, IoCheckmarkCircle, IoChevronUp, IoChevronDown, IoChevronForward, IoAdd, IoRemove 
} from "react-icons/io5";
import Header from "../../components/Header";
import { useCart } from "../../context/CartContext";
import "./casepage.css";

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

// Detail views extra images matching the mockup requirements
const phoneDetail1 = "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=800&auto=format&fit=crop&q=80";
const phoneDetail2 = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80";
const phoneDetail3 = "https://images.unsplash.com/photo-1574756568012-7defd023700d?w=800&auto=format&fit=crop&q=80";

const laptopDetail1 = "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=80";
const laptopDetail2 = "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&auto=format&fit=crop&q=80";
const laptopDetail3 = "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&auto=format&fit=crop&q=80";

const productsDb = {
  "1": {
    id: 1,
    title: "iPhone 15 Pro – Clear Grip Case",
    price: 1599,
    originalPrice: 1999,
    img: imgClearGripPhone,
    rating: 4.8,
    reviews: 924,
    tag: "BESTSELLER",
    desc: "Crystal clear transparency with double shock protection structure. Show off your device's original color with zero yellowing properties.",
    category: "Mobiles",
    compatibility: "Apple iPhone 15 Pro",
    brand: "Apple",
    model: "iPhone 15 Pro"
  },
  "2": {
    id: 2,
    title: "iPhone 14 Pro – Aramid Fiber Case",
    price: 3299,
    originalPrice: 4299,
    img: imgAramidFiberPhone,
    rating: 4.7,
    reviews: 431,
    tag: "NEW",
    desc: "Aerospace-grade aramid fiber case providing exceptional defense and premium carbon texture with zero signal interference.",
    category: "Mobiles",
    compatibility: "Apple iPhone 14 Pro",
    brand: "Apple",
    model: "iPhone 14 Pro"
  },
  "3": {
    id: 3,
    title: "Everyday Silicone Case",
    price: 999,
    originalPrice: 1299,
    img: imgSiliconePhone,
    rating: 4.6,
    reviews: 212,
    tag: "NEW",
    desc: "Soft touch medical-grade silicone bumper. Fits like a glove with micro-fiber lining to protect against raw body dust scratches.",
    category: "Mobiles",
    compatibility: "Apple iPhone 15",
    brand: "Apple",
    model: "iPhone 15"
  },
  "4": {
    id: 4,
    title: "MacBook Pro 14″ – Matte Clear Hard Shell",
    price: 2499,
    originalPrice: 3299,
    img: imgMacBookClearShell,
    rating: 4.7,
    reviews: 186,
    tag: null,
    desc: "Ultra-slim snap-on matte clear shell for MacBook Pro 14. Raised rubber feet for enhanced ventilation and anti-heat dissipation.",
    category: "laptop-Mac",
    compatibility: "Apple MacBook Pro 14\"",
    brand: "Apple",
    model: "MacBook Pro 14\""
  },
  "5": {
    id: 5,
    title: "iPhone 15 – Leather Wallet Case",
    price: 2899,
    originalPrice: 3699,
    img: imgLeatherWalletPhone,
    rating: 4.5,
    reviews: 98,
    tag: null,
    desc: "Handcrafted full-grain European leather case with dual card slots. Magnetically aligns with raw Qi and MagSafe charging accessories.",
    category: "Mobiles",
    compatibility: "Apple iPhone 15",
    brand: "Apple",
    model: "iPhone 15"
  },
  "6": {
    id: 6,
    title: "iPhone 13 – Everyday Slim Case",
    price: 1299,
    originalPrice: 1699,
    img: imgEverydaySlimPhone,
    rating: 4.6,
    reviews: 617,
    tag: null,
    desc: "Minimalist, pocket-friendly slim cover. Scratch-resistant finish and raised lip borders to defend rear camera lenses.",
    category: "Mobiles",
    compatibility: "Apple iPhone 13",
    brand: "Apple",
    model: "iPhone 13"
  },
  "7": {
    id: 7,
    title: "MacBook Air M2 – Carbon Fiber Shell",
    price: 2999,
    originalPrice: 3899,
    img: imgMacBookCarbonShell,
    rating: 4.8,
    reviews: 204,
    tag: null,
    desc: "Heavy-duty impact protection cover styled with premium carbon fiber textures. Tactile matte feel with laser-cut port alignment.",
    category: "laptop-Mac",
    compatibility: "Apple MacBook Air M2 (13-inch)",
    brand: "Apple",
    model: "MacBook Air M2 (13-inch)"
  },
  "8": {
    id: 8,
    title: "Galaxy S24 Ultra – Defender Series",
    price: 3499,
    originalPrice: 4499,
    img: imgDefenderPhone,
    rating: 4.9,
    reviews: 307,
    tag: "HOT",
    desc: "Military-grade drop protection meets sleek, pocket-friendly aesthetics with raw material backing options.",
    category: "Mobiles",
    compatibility: "Samsung Galaxy S24 Ultra",
    brand: "Samsung",
    model: "Galaxy S24 Ultra"
  },
  "9": {
    id: 9,
    title: "iPhone 15 Plus – MagSafe Silicone",
    price: 2199,
    originalPrice: 2899,
    img: imgMagSafeSiliconePhone,
    rating: 4.5,
    reviews: 143,
    tag: null,
    desc: "Fully compatible MagSafe liquid silicone case with micro-fiber lining and metal tactile button replacements.",
    category: "Mobiles",
    compatibility: "Apple iPhone 15 Plus",
    brand: "Apple",
    model: "iPhone 15 Plus"
  },
  "10": {
    id: 10,
    title: "Dell XPS 13 – Executive Leather Cover",
    price: 3499,
    originalPrice: 4499,
    img: imgDellXpsLeatherCover,
    rating: 4.6,
    reviews: 88,
    tag: null,
    desc: "Premium executive cover handcrafted from natural leather. Slim profile protection for Dell XPS 13 style.",
    category: "laptop-Windows",
    compatibility: "Dell XPS 13",
    brand: "Dell",
    model: "XPS 13"
  },
  "11": {
    id: 11,
    title: "Lenovo ThinkPad X1 – Rugged Bumper Case",
    price: 2999,
    originalPrice: 3899,
    img: imgLenovoThinkpadRuggedBumper,
    rating: 4.5,
    reviews: 54,
    tag: "NEW",
    desc: "Drop-tested protective bumper shell for ThinkPad X1. Heavy-duty elastomer guards with heat-vent ventilation structure.",
    category: "laptop-Windows",
    compatibility: "Lenovo ThinkPad X1 Carbon",
    brand: "Lenovo",
    model: "ThinkPad X1 Carbon"
  },
  "12": {
    id: 12,
    title: "HP Spectre x360 – Ultra-Slim Clear Case",
    price: 2299,
    originalPrice: 2899,
    img: imgHpSpectreSlimClear,
    rating: 4.7,
    reviews: 72,
    tag: null,
    desc: "Optical-grade clear scratch protection case for Spectre x360 convertible systems. Easy to install and remove.",
    category: "laptop-Windows",
    compatibility: "HP Spectre x360",
    brand: "HP",
    model: "Spectre x360"
  }
};

const defaultReviews = [
  {
    id: 1,
    name: "Michael T.",
    verified: true,
    rating: 5,
    date: "2 days ago",
    title: "Looks incredible in my home office",
    comment: "The level of detail on this print is insane. I got the large size with the matte black frame and it completely transforms my workspace. The paper quality is very thick and premium. Highly recommend to retro gaming fan."
  },
  {
    id: 2,
    name: "Sarah W.",
    verified: true,
    rating: 5,
    date: "1 week ago",
    title: "Great quality frame",
    comment: "I was hesitant to buy the framed version because shipping frames usually results in broken glass, but this was packed incredibly well. The plexiglass is clear and light, and the frame itself feels solid. The print is sharp."
  }
];

const relatedCasesDb = [
  { id: 2, title: "iPhone 14 Pro - Aramid Fiber Case", price: "₹3,299", img: imgAramidFiberPhone, rating: 4.7, reviews: 431 },
  { id: 8, title: "Galaxy S24 Ultra - Defender Series", price: "₹3,499", img: imgDefenderPhone, rating: 4.9, reviews: 307, tag: "HOT" },
  { id: 1, title: "iPhone 15 Pro - Clear Grip Case", price: "₹1,599", img: imgClearGripPhone, rating: 4.8, reviews: 924 },
  { id: 5, title: "iPhone 15 - Leather Wallet Case", price: "₹2,899", img: imgLeatherWalletPhone, rating: 4.5, reviews: 98 }
];

export default function CaseDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  // Default to Galaxy S24 Ultra (id 8) if not found
  const product = productsDb[id] || productsDb["8"];
  
  // States
  const [activeImg, setActiveImg] = useState(product.img);
  const [materialInlay, setMaterialInlay] = useState("carbon"); // carbon or alcantara
  const [quantity, setQuantity] = useState(1);
  const [activeAccordion, setActiveAccordion] = useState("01"); // "01", "02", "03"
  const [writeReviewOpen, setWriteReviewOpen] = useState(false);
  const [reviewsList, setReviewsList] = useState(defaultReviews);
  const [toastMessage, setToastMessage] = useState("");
  
  // Form states
  const [formName, setFormName] = useState("");
  const [formRating, setFormRating] = useState(5);
  const [formTitle, setFormTitle] = useState("");
  const [formComment, setFormComment] = useState("");

  useEffect(() => {
    // Reset page states when product ID changes
    setActiveImg(product.img);
    setMaterialInlay("carbon");
    setQuantity(1);
    setActiveAccordion("01");
    setWriteReviewOpen(false);
    window.scrollTo(0, 0);
  }, [id, product]);

  const handleQtyChange = (val) => {
    if (quantity + val >= 1) {
      setQuantity(quantity + val);
    }
  };

  const getInlayLabel = () => {
    return materialInlay === "carbon" ? "Carbon Fiber" : "Alcantara Suede";
  };

  const getInlaySubtext = () => {
    return materialInlay === "carbon" ? "Tactile Matte" : "Soft Touch Texture";
  };

  const calculateItemPrice = () => {
    const basePrice = product.price;
    const inlayPrice = materialInlay === "alcantara" ? 300 : 0;
    return basePrice + inlayPrice;
  };

  const calculateTotalPrice = () => {
    return calculateItemPrice() * quantity;
  };

  const calculateDiscountPercentage = () => {
    const currentPrice = calculateItemPrice();
    const oldPrice = product.originalPrice;
    if (!oldPrice) return 0;
    return Math.round(((oldPrice - currentPrice) / oldPrice) * 100);
  };

  const handleAddToCart = () => {
    const finalPrice = calculateTotalPrice();
    const added = addToCart(product, quantity, {
      brand: product.brand || "Samsung",
      model: product.model || "Galaxy S24 Ultra",
      type: "case",
      materialInlay: getInlayLabel(),
      inlaySubtext: getInlaySubtext()
    });
    if (!added) return;
    setToastMessage(`Added ${quantity}x ${product.title} (${getInlayLabel()}) to cart!`);
    setTimeout(() => {
      setToastMessage("");
    }, 3000);
  };

  const handleRelatedAddToCart = (item) => {
    const dbItem = productsDb[item.id] || product;
    const added = addToCart(dbItem, 1, {
      brand: dbItem.brand || "Apple",
      model: dbItem.model || "iPhone 14",
      type: "case"
    });
    if (!added) return;
    setToastMessage(`Added ${item.title} to cart!`);
    setTimeout(() => setToastMessage(""), 3000);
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
    
    // Reset Form
    setFormName("");
    setFormRating(5);
    setFormTitle("");
    setFormComment("");
  };

  const toggleAccordion = (code) => {
    setActiveAccordion(activeAccordion === code ? "" : code);
  };

  // Thumbnail list
  const isLaptop = product.category === "laptop-Mac" || product.category === "laptop-Windows";
  const thumbnails = [
    product.img,
    isLaptop ? laptopDetail1 : phoneDetail1,
    isLaptop ? laptopDetail2 : phoneDetail2,
    isLaptop ? laptopDetail3 : phoneDetail3
  ];

  return (
    <div className="cpd">
      <Header />

      {/* Floating Success Toast */}
      {toastMessage && (
        <div className="cpd-toast">
          <IoCheckmarkCircle className="cpd-toast-icon" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Container */}
      <main className="shared-container cpd-container">
        
        {/* Breadcrumb */}
        <div className="cpd-breadcrumb">
          <Link to="/">Home</Link>
          <span className="cpd-bc-sep">/</span>
          <Link to="/cases">Premium Cases</Link>
          <span className="cpd-bc-sep">/</span>
          <span className="cpd-bc-current">{product.compatibility} - {product.title}</span>
        </div>

        {/* Config Core Block */}
        <section className="cpd-core-grid">
          {/* Gallery left column */}
          <div className="cpd-gallery-col">
            <div className="cpd-main-image-container">
              {product.tag && (
                <span className="cpd-main-badge">
                  {product.tag}
                </span>
              )}
              <img src={activeImg} alt={product.title} className="cpd-main-img" />
            </div>
            
            <div className="cpd-thumb-row">
              {thumbnails.map((t, idx) => (
                <button 
                  key={idx} 
                  className={`cpd-thumb-btn ${activeImg === t ? "cpd-thumb-active" : ""}`}
                  onClick={() => setActiveImg(t)}
                >
                  <img src={t} alt={`Thumbnail ${idx + 1}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Details & Config right column */}
          <div className="cpd-info-col">
            <div className="cpd-ratings-row">
              <div className="cpd-stars-wrap">
                {[...Array(5)].map((_, i) => (
                  <IoStar 
                    key={i} 
                    className={i < Math.floor(product.rating) ? "cpd-star-filled" : "cpd-star-empty"} 
                  />
                ))}
              </div>
              <span className="cpd-reviews-count">{product.rating} ({product.reviews.toLocaleString()} reviews)</span>
              <button className="cpd-share-btn">Share</button>
            </div>

            <h1 className="cpd-title">{product.title}</h1>
            <p className="cpd-compatibility-sub">For {product.compatibility}</p>
            <p className="cpd-description">{product.desc}</p>

            <div className="cpd-price-row">
              <span className="cpd-price">₹{calculateItemPrice().toLocaleString()}</span>
              {product.originalPrice && (
                <>
                  <span className="cpd-original-price">₹{product.originalPrice.toLocaleString()}</span>
                  <span className="cpd-save-badge">Save {calculateDiscountPercentage()}%</span>
                </>
              )}
            </div>

            {/* Select Material Inlay */}
            <div className="cpd-config-item">
              <label className="cpd-config-label">SELECT MATERIAL INLAY</label>
              <div className="cpd-inlay-grid">
                <button 
                  className={`cpd-inlay-card ${materialInlay === "carbon" ? "active" : ""}`}
                  onClick={() => setMaterialInlay("carbon")}
                >
                  <div className="cpd-inlay-radio">
                    <span className="cpd-radio-dot"></span>
                  </div>
                  <div className="cpd-inlay-details">
                    <span className="cpd-inlay-title">Carbon Fiber</span>
                    <span className="cpd-inlay-desc">Tactile Matte</span>
                  </div>
                </button>

                <button 
                  className={`cpd-inlay-card ${materialInlay === "alcantara" ? "active" : ""}`}
                  onClick={() => setMaterialInlay("alcantara")}
                >
                  <div className="cpd-inlay-radio">
                    <span className="cpd-radio-dot"></span>
                  </div>
                  <div className="cpd-inlay-details">
                    <span className="cpd-inlay-title">Alcantara Suede</span>
                    <span className="cpd-inlay-desc">Soft Touch Texture (+₹300)</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="cpd-actions-row">
              {/* Quantity Selector */}
              <div className="cpd-qty-selector">
                <button onClick={() => handleQtyChange(-1)} className="cpd-qty-btn"><IoRemove /></button>
                <span className="cpd-qty-num">{quantity}</span>
                <button onClick={() => handleQtyChange(1)} className="cpd-qty-btn"><IoAdd /></button>
              </div>

              {/* Add to Cart */}
              <button className="cpd-add-to-cart-btn" onClick={handleAddToCart}>
                <IoCartOutline className="cpd-btn-icon" />
                Add to Cart
              </button>
            </div>

            {/* Highlights bullets */}
            <div className="cpd-bullets-list">
              <div className="cpd-bullet-item">
                <span className="cpd-bullet-dot">🛡️</span>
                <span><strong>10ft Drop Certified:</strong> Military-grade impact absorbing corners.</span>
              </div>
              <div className="cpd-bullet-item">
                <span className="cpd-bullet-dot">⚡</span>
                <span><strong>MagSafe Compatible:</strong> Perfect alignment with custom charging wraps.</span>
              </div>
            </div>

            {/* Shipping Details */}
            <div className="cpd-shipping-highlights">
              <div className="cpd-ship-highlight">
                <span className="cpd-ship-icon">📦</span>
                <span>Free Express Delivery in India</span>
              </div>
              <div className="cpd-ship-highlight">
                <span className="cpd-ship-icon">🔄</span>
                <span>7-Day Replacement Policy</span>
              </div>
            </div>
          </div>
        </section>

        {/* Features Showcase Section */}
        <section className="cpd-features-section">
          <div className="cpd-section-title-wrap">
            <span className="cpd-feat-eyebrow">ENGINEERED TO PROTECT</span>
            <h2>Military Grade Protection, Refined</h2>
            <p>We do not compromise. High-quality composites meet authentic outer textures.</p>
          </div>

          <div className="cpd-features-grid">
            <div className="cpd-feature-card">
              <div className="cpd-feat-media">
                <img src="https://i.pinimg.com/1200x/dc/03/02/dc0302337dcc48b8b95f08bc00d0e9e0.jpg" alt="Drop Certified Close Up" />
              </div>
              <h3>3 Meter Drop Certified</h3>
              <p>Material geometries micro-structures absorb up to 90% of dynamic physical force from vertical drop impacts on concrete.</p>
            </div>

            <div className="cpd-feature-card">
              <div className="cpd-feat-media">
                <img src="https://i.pinimg.com/1200x/81/da/75/81da75891cc81951d8bb07553fdae8a0.jpg" alt="Non-Slip Grip close up" />
              </div>
              <h3>Non-Slip Grip Technology</h3>
              <p>The custom-cut textures offer exceptional opposing friction to significantly decrease drops.</p>
            </div>

            <div className="cpd-feature-card">
              <div className="cpd-feat-media">
                <img src="https://i.pinimg.com/1200x/2f/00/2c/2f002c723ddd2f5538d0808206e943b4.jpg" alt="Integrated MagSafe close up" />
              </div>
              <h3>Integrated MagSafe Ring</h3>
              <p>Magnetic iron circle array built into case layers to enable strong MagSafe attachment.</p>
            </div>
          </div>
        </section>

        {/* Technical Specs Accordion */}
        <section className="cpd-specs-section">
          <h2>Technical Specifications</h2>
          <p className="cpd-specs-sub">Every detail designed, tested and refined for absolute device harmony.</p>

          <div className="cpd-accordion-group">
            {/* Spec 1 */}
            <div className="cpd-accordion-item">
              <button className="cpd-accordion-header" onClick={() => toggleAccordion("01")}>
                <span>01. PREMIUM MATERIAL INTEGRATION</span>
                {activeAccordion === "01" ? <IoChevronUp /> : <IoChevronDown />}
              </button>
              <div className={`cpd-accordion-body ${activeAccordion === "01" ? "active" : ""}`}>
                <p>Using authentic premium 3M and real-feel materials on the back panel, combined with flexible yet durable polymer side guards, the case gives you rich tactile pleasure and heavy resistance against concrete scratches.</p>
              </div>
            </div>

            {/* Spec 2 */}
            <div className="cpd-accordion-item">
              <button className="cpd-accordion-header" onClick={() => toggleAccordion("02")}>
                <span>02. DIRECT DYNAMIC BUTTONS</span>
                {activeAccordion === "02" ? <IoChevronUp /> : <IoChevronDown />}
              </button>
              <div className={`cpd-accordion-body ${activeAccordion === "02" ? "active" : ""}`}>
                <p>Ultra-precise tactility with independent polymer button covers that click exactly like raw metal buttons. Zero resistance feedback wraps perfectly around each switch.</p>
              </div>
            </div>

            {/* Spec 3 */}
            <div className="cpd-accordion-item">
              <button className="cpd-accordion-header" onClick={() => toggleAccordion("03")}>
                <span>03. LIFETIME PRECISION GUARANTEE</span>
                {activeAccordion === "03" ? <IoChevronUp /> : <IoChevronDown />}
              </button>
              <div className={`cpd-accordion-body ${activeAccordion === "03" ? "active" : ""}`}>
                <p>Laser-cut exact dimensions and alignment ensures compatibility with edge-to-edge screen guards, camera lens shields, and all standard third-party USB-C cables.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section className="cpd-reviews-section">
          <div className="cpd-reviews-header">
            <h2>Customer Reviews</h2>
            <button className="cpd-write-btn" onClick={() => setWriteReviewOpen(!writeReviewOpen)}>Write a Review</button>
          </div>

          {/* Form write review */}
          {writeReviewOpen && (
            <form onSubmit={handleAddReview} className="cpd-review-form">
              <h3>Write a Review</h3>
              <div className="cpd-form-row">
                <div className="cpd-form-group">
                  <label>Your Name</label>
                  <input 
                    type="text" 
                    value={formName} 
                    onChange={(e) => setFormName(e.target.value)} 
                    placeholder="e.g. Michael S." 
                    required 
                  />
                </div>
                <div className="cpd-form-group">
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
              <div className="cpd-form-group">
                <label>Review Title</label>
                <input 
                  type="text" 
                  value={formTitle} 
                  onChange={(e) => setFormTitle(e.target.value)} 
                  placeholder="e.g. Looks incredible!" 
                  required 
                />
              </div>
              <div className="cpd-form-group">
                <label>Comment</label>
                <textarea 
                  rows="4" 
                  value={formComment} 
                  onChange={(e) => setFormComment(e.target.value)} 
                  placeholder="Share your detailed feedback..." 
                  required 
                />
              </div>
              <div className="cpd-form-actions">
                <button type="submit" className="cpd-submit-btn">Submit Review</button>
                <button type="button" className="cpd-cancel-btn" onClick={() => setWriteReviewOpen(false)}>Cancel</button>
              </div>
            </form>
          )}

          <div className="cpd-reviews-layout">
            <div className="cpd-reviews-summary">
              <span className="cpd-rating-avg">4.8</span>
              <div className="cpd-rating-stars">
                {[...Array(5)].map((_, i) => <span key={i} className="cpd-review-star">★</span>)}
              </div>
              <span className="cpd-rating-sub">Based on {reviewsList.length} reviews</span>
              
              <div className="cpd-breakdown">
                <div className="cpd-breakdown-row">
                  <span>5 ★</span>
                  <div className="cpd-progress-bar"><div className="cpd-progress-fill" style={{ width: '85%' }} /></div>
                  <span>73</span>
                </div>
                <div className="cpd-breakdown-row">
                  <span>4 ★</span>
                  <div className="cpd-progress-bar"><div className="cpd-progress-fill" style={{ width: '12%' }} /></div>
                  <span>10</span>
                </div>
                <div className="cpd-breakdown-row">
                  <span>3 ★</span>
                  <div className="cpd-progress-bar"><div className="cpd-progress-fill" style={{ width: '3%' }} /></div>
                  <span>2</span>
                </div>
                <div className="cpd-breakdown-row">
                  <span>2 ★</span>
                  <div className="cpd-progress-bar"><div className="cpd-progress-fill" style={{ width: '0%' }} /></div>
                  <span>0</span>
                </div>
                <div className="cpd-breakdown-row">
                  <span>1 ★</span>
                  <div className="cpd-progress-bar"><div className="cpd-progress-fill" style={{ width: '1%' }} /></div>
                  <span>1</span>
                </div>
              </div>
            </div>

            <div className="cpd-reviews-list">
              {reviewsList.map((rev) => (
                <div className="cpd-review-card" key={rev.id}>
                  <div className="cpd-rev-meta">
                    <div className="cpd-rev-stars">{"★".repeat(rev.rating)}</div>
                    <span className="cpd-rev-date">{rev.date}</span>
                  </div>
                  <h4>{rev.title}</h4>
                  <p>{rev.comment}</p>
                  <div className="cpd-rev-author">
                    <span className="cpd-author-name">{rev.name}</span>
                    {rev.verified && <span className="cpd-verified-tag">✓ Verified Buyer</span>}
                  </div>
                </div>
              ))}
              <a href="#reviews" className="cpd-all-reviews-link" onClick={(e) => { e.preventDefault(); alert("Show all reviews features coming soon!"); }}>Read all {reviewsList.length} reviews</a>
            </div>
          </div>
        </section>

        {/* Related Cases Section */}
        <section className="cpd-related-section">
          <h2>Explore Other Premium Cases</h2>
          <div className="cpd-related-grid">
            {relatedCasesDb.map((item) => (
              <div className="cpd-related-card" key={item.id}>
                <Link to={`/cases/${item.id}`} className="cpd-rel-link">
                  <div className="cpd-rel-img-box">
                    {item.tag && <span className="cpd-rel-tag">{item.tag}</span>}
                    <img src={item.img} alt={item.title} />
                  </div>
                  <div className="cpd-rel-body">
                    <div className="cpd-rel-rating-row">
                      <span className="cpd-rel-stars">★★★★★</span>
                      <span className="cpd-rel-count">({item.reviews})</span>
                    </div>
                    <h3>{item.title}</h3>
                  </div>
                </Link>
                <div className="cpd-rel-footer">
                  <span className="cpd-rel-price">{item.price}</span>
                  <button className="cpd-rel-add-btn" onClick={() => handleRelatedAddToCart(item)}>+ Add</button>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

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
