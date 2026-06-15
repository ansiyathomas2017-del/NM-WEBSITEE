import { useEffect, useRef, useState } from "react";
import { IoCheckmarkCircle, IoClose, IoLogoInstagram, IoLogoTwitter, IoLogoYoutube } from "react-icons/io5";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { brandModelsMap } from "../../data/deviceModels";
import heroCopy from "../../assets/hero-copy.svg";
import heroCopyHolographic from "../../assets/hero-copy-holographic.svg";
import heroCopyRugged from "../../assets/hero-copy-rugged.svg";
import heroCopyPastel from "../../assets/hero-copy-pastel.svg";
import heroBannerHolographic from "../../assets/hero-banner-holographic.png";
import heroBannerRugged from "../../assets/hero-banner-rugged.png";
import heroBannerPastel from "../../assets/hero-banner-pastel.png";
import logo from "../../assets/logo.png";
import categoryLaptop from "../../assets/category-laptop.png";
import categoryPhone from "../../assets/category-phone.png";
import categoryAudio from "../../assets/category-audio.png";
import categoryCamera from "../../assets/category-camera.png";
import categoryWearable from "../../assets/category-wearable.png";
import categoryAccessories from "../../assets/category-accessories.png";
import screenProtector from "../screenprotectors/images/aebe2156774ffd9fe1c08d5ec5d73a7a.jpg";
import acerLogo from "../../assets/brand-logos/acer.png";
import asusLogo from "../../assets/brand-logos/asus.png";
import autelLogo from "../../assets/brand-logos/autel-robotics.png";
import canonLogo from "../../assets/brand-logos/canon.png";
import dellLogo from "../../assets/brand-logos/dell.png";
import djiLogo from "../../assets/brand-logos/dji.png";
import fujifilmLogo from "../../assets/brand-logos/fujifilm.png";
import googleLogo from "../../assets/brand-logos/google.png";
import hpLogo from "../../assets/brand-logos/hp.png";
import lenovoLogo from "../../assets/brand-logos/lenovo.png";
import nikonLogo from "../../assets/brand-logos/nikon.png";
import onePlusLogo from "../../assets/brand-logos/oneplus.png";
import panasonicLogo from "../../assets/brand-logos/panasonic.png";
import parrotLogo from "../../assets/brand-logos/parrot.png";
import potensicLogo from "../../assets/brand-logos/potensic.png";
import samsungLogo from "../../assets/brand-logos/samsung.png";
import skydioLogo from "../../assets/brand-logos/skydio.png";
import sonyLogo from "../../assets/brand-logos/sony.png";
import vivoLogo from "../../assets/brand-logos/vivo.png";
import xiaomiLogo from "../../assets/brand-logos/xiaomi.png";
import "./HomePage.css";

// Production placeholder images matching specific product and category contexts
const heroImg = "https://i.pinimg.com/736x/e4/38/03/e43803bb1d25510695b5c8b64d970832.jpg";
const caseBlack = "https://i.pinimg.com/1200x/47/3a/22/473a2298390f4c994104b5ead6835885.jpg";
const caseMatte = "https://i.pinimg.com/1200x/dc/03/02/dc0302337dcc48b8b95f08bc00d0e9e0.jpg";
const caseLeather = "https://i.pinimg.com/736x/ff/ff/55/ffff55b0d4bcb546c3a7402949af3f90.jpg";
const skinAurora = "https://i.pinimg.com/1200x/9f/51/20/9f5120c406d15a19b574c3b54b73d738.jpg";
const skinCarbon = "https://i.pinimg.com/1200x/81/da/75/81da75891cc81951d8bb07553fdae8a0.jpg";
const skinPrism = "https://i.pinimg.com/736x/63/75/e0/6375e0306bb9c7073c9d65000ffb854c.jpg";
const accessoryAdapter = "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800&auto=format&fit=crop&q=80";
const printWall = "https://i.pinimg.com/736x/4c/b2/de/4cb2dedf88067db4006d227d5f59b4b5.jpg";
const impactImg = "https://i.pinimg.com/736x/fd/a0/e3/fda0e308ce0f741cca90b7d9b32f04fe.jpg";
const stepImg1 = "https://i.pinimg.com/1200x/f7/5b/33/f75b33e4bc43fb0b79c6cf426aebd8db.jpg";
const stepImg2 = "https://i.pinimg.com/1200x/61/28/04/612804bcd698dc995f9bd14bfc7312cb.jpg";
const stepImg3 = "https://i.pinimg.com/1200x/30/1a/12/301a121571a5a6b79145321262bbae8f.jpg";
const retroSticker = "https://i.pinimg.com/736x/f7/8c/86/f78c86d61d7404a1a7b355be7993b033.jpg";
const y2kSticker = "https://i.pinimg.com/736x/53/22/db/5322db57dd3a13482e7e3414f68a40da.jpg";
const monoSticker = "https://i.pinimg.com/736x/db/51/4c/db514c1acbc560b26c0a871328b5404f.jpg";
const nenonSticker = "https://i.pinimg.com/1200x/2a/58/3c/2a583cf6f06b5bbcf00d57720dd2d945.jpg";
const cityPrint = "https://i.pinimg.com/1200x/c5/23/78/c523786bd246c3456b7cd6b94309311f.jpg";
const wavePrint = "https://i.pinimg.com/1200x/fb/c1/b4/fbc1b4dd3118d6799748bbfa47b89a75.jpg";
const gridPrint = "https://i.pinimg.com/1200x/2f/00/2c/2f002c723ddd2f5538d0808206e943b4.jpg";
const colorPrint = "https://i.pinimg.com/1200x/0f/07/6b/0f076b817ccc043aaf2eeb8e8aef880d.jpg";
const sahara = "https://i.pinimg.com/736x/1a/47/38/1a4738d7e2ed83f98e823bf22b7a2503.jpg";
const indigo = "https://i.pinimg.com/736x/84/dd/c1/84ddc1815e7ee52ec6042eaf61a9bc56.jpg";
const olive = "https://i.pinimg.com/736x/c7/07/31/c707315496b3eb44166785ebe4ee02bd.jpg";
const crimson = "https://i.pinimg.com/736x/12/13/fb/1213fb0da139f05f569006ff27c2f75e.jpg";

const heroBanners = [
  {
    image: heroImg,
    copy: heroCopy,
    alt: "New Season Drop. Your Tech. Your Masterpiece. Premium skins, cases, and accessories crafted for the devices you live on.",
    button: "Shop the drop",
    target: "shop",
  },
  {
    image: heroBannerHolographic,
    copy: heroCopyHolographic,
    alt: "Holographic Edition. Shift the Light. Own the Moment. Iridescent skins that transform with every angle.",
    button: "Explore skins",
    target: "collections",
  },
  {
    image: heroBannerRugged,
    copy: heroCopyRugged,
    alt: "Built for Impact. Protection First. Style Always. Rugged cases and accessories engineered for demanding days.",
    button: "Shop cases",
    target: "cases",
  },
  {
    image: heroBannerPastel,
    copy: heroCopyPastel,
    alt: "Pastel Collection. Soft Colors. Bold Personality. Fresh shades for phones, laptops, audio, and accessories.",
    button: "Browse collection",
    target: "collections",
  },
];

const collections = [
  { title: "Skins", img: skinAurora, to: "/skins" },
  { title: "Cases", img: caseBlack, to: "/cases" },
  { title: "Screen Protectors", img: screenProtector, to: "/screenprotectors" },
  { title: "Accessories", img: accessoryAdapter, to: "/accessories" },
];
const categories = [
  { name: "Laptops", img: categoryLaptop, to: "/category/laptops" },
  { name: "Phones", img: categoryPhone, to: "/category/phones" },
  { name: "Audio", img: categoryAudio, to: "/category/audio" },
  { name: "Cameras", img: categoryCamera, to: "/category/cameras" },
  { name: "Wearables", img: categoryWearable, to: "/category/wearables" },
  { name: "Accessories", img: categoryAccessories, to: "/category/accessories" },
];

/* const phoneSubcategories = [
  { name: "Phone Skins", img: categoryPhone, to: "/skins" },
  { name: "Phone Cases", img: caseBlack, to: "/cases" },
  { name: "Screen Protectors", img: categoryPhone, to: "/screenprotectors" },
  { name: "Phone Accessories", img: categoryAccessories, to: "/accessories" },
]; */

// Prices modified from dollars to Indian Rupees (INR)
const featured = [
  { title: "Aurora Skin", price: "₹1,999", img: skinAurora },
  { title: "Carbon Wrap", price: "₹2,699", img: skinCarbon },
  { title: "Prism Decal", price: "₹1,499", img: skinPrism },
  { title: "Matte Black", price: "₹2,299", img: caseMatte },
];

const premium = [
  { title: "Modular Case", price: "₹3,999", img: caseBlack },
  { title: "Vintage Sleeve", price: "₹2,999", img: caseLeather },
  { title: "Leather Strap", price: "₹1,799", img: caseLeather },
  { title: "Pro Stand", price: "₹4,499", img: caseMatte },
];
const stickers = [
  { title: "Retro Pack", price: "₹799", img: retroSticker },
  { title: "Y2K Bundle", price: "₹999", img: y2kSticker },
  { title: "Mono Set", price: "₹699", img: monoSticker },
  { title: "Neon Pack", price: "₹899", img: nenonSticker },
];
const prints = [
  { title: "City Lights", price: "₹1,599", img: cityPrint },
  { title: "Wave Form", price: "₹1,899", img: wavePrint },
  { title: "Minimal Grid", price: "₹1,399", img: gridPrint },
  { title: "Color Block", price: "₹1,999", img: colorPrint },
];
const rugs = [
  { title: "Sahara Sand", price: "₹9,999", img: sahara },
  { title: "Indigo Drift", price: "₹11,499", img: indigo },
  { title: "Olive Field", price: "₹8,999", img: olive },
  { title: "Crimson Ash", price: "₹10,999", img: crimson },
];

const brandLogos = [
  { name: "Google", src: googleLogo },
  { name: "Samsung", src: samsungLogo },
  { name: "Xiaomi", src: xiaomiLogo },
  { name: "OnePlus", src: onePlusLogo },
  { name: "Vivo", src: vivoLogo },
  { name: "Acer", src: acerLogo },
  { name: "ASUS", src: asusLogo },
  { name: "Dell", src: dellLogo },
  { name: "HP", src: hpLogo },
  { name: "Lenovo", src: lenovoLogo },
  { name: "Canon", src: canonLogo },
  { name: "Fujifilm", src: fujifilmLogo },
  { name: "Nikon", src: nikonLogo },
  { name: "Panasonic", src: panasonicLogo },
  { name: "Sony", src: sonyLogo },
  { name: "Autel Robotics", src: autelLogo },
  { name: "DJI", src: djiLogo },
  { name: "Parrot", src: parrotLogo },
  { name: "Potensic", src: potensicLogo },
  { name: "Skydio", src: skydioLogo },
];


import Header from "../../components/Header";

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".hp-reveal, .hp-reveal-stagger");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default function HomePage() {
  useReveal();
  const { addToCart } = useCart();
  const [toastMessage, setToastMessage] = useState("");
  const [activeHero, setActiveHero] = useState(0);
  const [customizingSkin, setCustomizingSkin] = useState(null);
  const [skinBrand, setSkinBrand] = useState("Apple");
  const [skinModel, setSkinModel] = useState(brandModelsMap.Apple[1]);
  const [skinCoverage, setSkinCoverage] = useState("standard");
  const [skinFinish, setSkinFinish] = useState("Matte");
  // const [showPhoneSubcategories, setShowPhoneSubcategories] = useState(false);
  const heroTouchStart = useRef(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveHero((current) => (current + 1) % heroBanners.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  const handleHeroTouchStart = (event) => {
    heroTouchStart.current = event.touches[0].clientX;
  };

  const handleHeroTouchEnd = (event) => {
    if (heroTouchStart.current === null) return;

    const distance = event.changedTouches[0].clientX - heroTouchStart.current;
    if (Math.abs(distance) > 50) {
      setActiveHero((current) => (
        distance < 0
          ? (current + 1) % heroBanners.length
          : (current - 1 + heroBanners.length) % heroBanners.length
      ));
    }
    heroTouchStart.current = null;
  };

  useEffect(() => {
    if (!customizingSkin) return undefined;

    const handleEscape = (event) => {
      if (event.key === "Escape") setCustomizingSkin(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [customizingSkin]);

  const openSkinCustomizer = (skin) => {
    setCustomizingSkin(skin);
    setSkinBrand("Apple");
    setSkinModel(brandModelsMap.Apple[1]);
    setSkinCoverage("standard");
    setSkinFinish("Matte");
  };

  const handleBrandChange = (event) => {
    const brand = event.target.value;
    setSkinBrand(brand);
    setSkinModel(brandModelsMap[brand][0]);
  };

  const handleAddSkin = () => {
    if (!customizingSkin || !skinBrand || !skinModel) return;

    const added = addToCart({ ...customizingSkin, id: customizingSkin.title.replace(/\s+/g, "") }, 1, {
      type: "skin",
      brand: skinBrand,
      model: skinModel,
      coverage: skinCoverage,
      finish: skinFinish,
    });
    if (!added) return;
    setToastMessage(`Added ${customizingSkin.title} for ${skinBrand} ${skinModel} to cart!`);
    setCustomizingSkin(null);
    setTimeout(() => setToastMessage(""), 3000);
  };

  const handleAddCase = (p) => {
    const added = addToCart({ ...p, id: p.title.replace(/\s+/g, "") }, 1, {
      type: "case",
      brand: "Apple",
      model: "iPhone 15 Pro"
    });
    if (!added) return;
    setToastMessage(`Added ${p.title} (Apple iPhone 15 Pro Case) to cart!`);
    setTimeout(() => setToastMessage(""), 3000);
  };

  const handleAddPoster = (p) => {
    const added = addToCart({ ...p, id: p.title.replace(/\s+/g, "") }, 1, {
      type: "poster",
      brand: "Minimalist",
      model: p.title
    });
    if (!added) return;
    setToastMessage(`Added ${p.title} Poster to cart!`);
    setTimeout(() => setToastMessage(""), 3000);
  };

  const handleScroll = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="hp">
      <Header />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="hp-toast">
          <IoCheckmarkCircle className="hp-toast-icon" />
          <span>{toastMessage}</span>
        </div>
      )}

      {customizingSkin && (
        <div className="hp-customizer-backdrop" role="presentation" onMouseDown={() => setCustomizingSkin(null)}>
          <div
            className="hp-customizer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="skin-customizer-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button className="hp-customizer-close" type="button" aria-label="Close customizer" onClick={() => setCustomizingSkin(null)}>
              <IoClose />
            </button>
            <div className="hp-customizer-preview">
              <img src={customizingSkin.img} alt={customizingSkin.title} />
              <span>Selected skin</span>
              <h3>{customizingSkin.title}</h3>
              <p>{customizingSkin.price}{skinCoverage === "full" ? " + Rs. 400" : ""}</p>
            </div>
            <div className="hp-customizer-form">
              <div className="hp-customizer-header">
                <span className="hp-customizer-eyebrow">Made for your device</span>
                <h2 id="skin-customizer-title">Customize your skin</h2>
                <p>Choose the device, coverage, and finish that fit your style.</p>
              </div>

              <div className="hp-customizer-fields">
                <label>
                  Brand
                  <select value={skinBrand} onChange={handleBrandChange}>
                    {Object.keys(brandModelsMap).map((brand) => <option key={brand}>{brand}</option>)}
                  </select>
                </label>
                <label>
                  Model
                  <select value={skinModel} onChange={(event) => setSkinModel(event.target.value)}>
                    {brandModelsMap[skinBrand].map((model) => <option key={model}>{model}</option>)}
                  </select>
                </label>
              </div>

              <fieldset className="hp-customizer-options">
                <legend>Coverage</legend>
                <label className={skinCoverage === "standard" ? "active" : ""}>
                  <input type="radio" name="skin-coverage" value="standard" checked={skinCoverage === "standard"} onChange={(event) => setSkinCoverage(event.target.value)} />
                  <span><strong>Standard</strong><small>Back panel coverage</small></span>
                  <i className="hp-coverage-indicator" aria-hidden="true">✓</i>
                </label>
                <label className={skinCoverage === "full" ? "active" : ""}>
                  <input type="radio" name="skin-coverage" value="full" checked={skinCoverage === "full"} onChange={(event) => setSkinCoverage(event.target.value)} />
                  <span><strong>Full wrap</strong><small>Edges included, + Rs. 400</small></span>
                  <i className="hp-coverage-indicator" aria-hidden="true">✓</i>
                </label>
              </fieldset>

              <label className="hp-customizer-finish">
                Finish
                <select value={skinFinish} onChange={(event) => setSkinFinish(event.target.value)}>
                  <option>Matte</option>
                  <option>Glossy</option>
                  <option>Textured</option>
                </select>
              </label>

              <button className="hp-btn hp-btn-primary hp-customizer-submit" type="button" onClick={handleAddSkin}>
                Add customized skin to cart
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hero */}
      <section
        className="hp-hero"
        onTouchStart={handleHeroTouchStart}
        onTouchEnd={handleHeroTouchEnd}
      >
        {heroBanners.map((banner, index) => (
          <div
            className={`hp-hero-bg${index === activeHero ? " active" : ""}`}
            style={{ backgroundImage: `url(${banner.image})` }}
            key={banner.image}
          />
        ))}
        <div className="hp-hero-overlay" />
        <div className="hp-container hp-hero-content">
          <img
            className="hp-hero-copy-image"
            src={heroBanners[activeHero].copy}
            alt={heroBanners[activeHero].alt}
            draggable="false"
            key={heroBanners[activeHero].copy}
          />
          <button
            className="hp-btn hp-btn-primary hp-btn-hero"
            onClick={(e) => handleScroll(e, heroBanners[activeHero].target)}
          >
            {heroBanners[activeHero].button}
          </button>
        </div>
        <div className="hp-hero-dots">
          {heroBanners.map((banner, index) => (
            <button
              className={index === activeHero ? "active" : ""}
              aria-label={`Show banner ${index + 1}`}
              aria-current={index === activeHero ? "true" : undefined}
              onClick={() => setActiveHero(index)}
              key={banner.image}
            >
              <span className="hp-hero-dot-marker" aria-hidden="true" />
            </button>
          ))}
        </div>
      </section>

      {/* Collections */}
      <section id="collections" className="hp-section">
        <div className="hp-container shared-container">
          <div className="hp-section-head">
            <h2>Explore the Collections</h2>
          </div>
          <div className="hp-grid-4 hp-reveal-stagger">
            {collections.map((c) => (
              <Link className="hp-card" to={c.to} key={c.title}>
                <div className="hp-card-media">
                  <img src={c.img} alt={c.title} loading="lazy" />
                </div>
                <div className="hp-card-body">
                  <h3>{c.title}</h3>
                  <p>Curated picks for every device</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Split banner */}
      <section className="hp-section" style={{ paddingTop: 0 }}>
        <div className="hp-container hp-split-container">
          <div className="hp-split hp-reveal">
            <div className="hp-split-text">
              <h2>Gear Up.<br />Browse All.</h2>
              <p>Shop our complete catalog of skins, cases, stickers, and prints designed to elevate your everyday carry.</p>
              <button className="hp-btn hp-btn-dark" onClick={(e) => handleScroll(e, "shop")}>Browse all</button>
            </div>
            <div className="hp-split-media">
              <img src={skinAurora} alt="Gear collection" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* Category */}
      <section id="shop" className="hp-section" style={{ paddingTop: 0 }}>
        <div className="hp-container shared-container">
          <div className="hp-section-head">
            <h2>Browse by Category</h2>
          </div>
          <div className="hp-grid-6 hp-reveal-stagger">
            {categories.map((c) => (
              <Link
                className="hp-cat"
                key={c.name}
                to={c.to}
              >
                <div className="hp-cat-img">
                  <img src={c.img} alt={c.name} loading="lazy" />
                </div>
                <span>{c.name}</span>
              </Link>
            ))}
          </div>
          {/* Phone subcategory panel disabled.
          {showPhoneSubcategories && (
            <div className="hp-phone-subcategories">
              <div className="hp-phone-subcategories-head">
                <div>
                  <span className="hp-phone-subcategories-label">Phones</span>
                  <h3>Choose a subcategory</h3>
                </div>
                <button type="button" onClick={() => setShowPhoneSubcategories(false)}>Close</button>
              </div>
              <div className="hp-phone-subcategories-grid">
                {phoneSubcategories.map((subcategory) => (
                  <Link className="hp-phone-subcategory-card" to={subcategory.to} key={subcategory.name}>
                    <img src={subcategory.img} alt="" loading="lazy" />
                    <span>{subcategory.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          )} */}
        </div>
      </section>

      {/* Premium brands band */}
      <section className="hp-band" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,.6),rgba(0,0,0,.7)), url(${skinCarbon})` }}>
        <div className="hp-container hp-band-content">
          <h2>PREMIUM BRANDS ONLY</h2>
          <p>Partnered with the makers who obsess over materials, fit, and finish.</p>
          <button className="hp-btn hp-btn-outline" onClick={(e) => handleScroll(e, "brands")}>Shop brands</button>
        </div>
      </section>

      {/* Brand logos */}
      <section id="brands" className="hp-section" style={{ paddingBottom: 0 }}>
        <div className="hp-container shared-container">
          <div className="hp-section-head hp-brand-section-head">
            <h2>Shop Top Brands</h2>
          </div>
          <div className="hp-marquee">
            <div className="hp-marquee-track" key="uploaded-brand-logos-v2">
              {[...brandLogos, ...brandLogos].map((brand, i) => (
                <div className="hp-brand" key={`${brand.name}-${i}`}>
                  <div className="hp-brand-frame">
                    <img
                      src={brand.src}
                      alt={`${brand.name} logo`}
                      className="hp-brand-img"
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Redefine textures dark band */}
      <section className="hp-band" style={{ backgroundImage: "linear-gradient(rgba(0,0,0,.6),rgba(0,0,0,.7)), url('https://i.pinimg.com/736x/a4/9f/1c/a49f1c682f842257e1b85b42167a7894.jpg')", padding: "72px 0" }}>
        <div className="hp-container hp-band-content">
          <h2 className="hp-display">REDEFINE TEXTURES</h2>
          <p>Tactile finishes engineered for grip, glow, and grit.</p>
        </div>
      </section>

      {/* Featured skins */}
      <section className="hp-section">
        <div className="hp-container shared-container">
          <div className="hp-section-head">
            <h2>Featured Skins</h2>
          </div>
          <div className="hp-grid-4 hp-reveal-stagger">
            {featured.map((p) => (
              <div className="hp-product" key={p.title}>
                <div className="hp-product-media">
                  <img src={p.img} alt={p.title} loading="lazy" />
                </div>
                <h3>{p.title}</h3>
                <div className="hp-price">{p.price}</div>
                <button className="hp-btn hp-btn-ghost" onClick={() => openSkinCustomizer(p)}>Customize</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Built for impact band */}
      <section
        className="hp-band hp-band-right"
        style={{
          backgroundImage:
            `linear-gradient(90deg, rgba(0,0,0,.6), rgba(0,0,0,.2)), url(${impactImg})`,
        }}
      >
        <div className="hp-container">
          <div className="hp-band-right-content">
            <h2>Built for Impact.</h2>
            <p>Drop-tested protection meets minimalist design. Stand out without compromise.</p>
            <button className="hp-btn hp-btn-light">Explore cases</button>
          </div>
        </div>
      </section>

      {/* Premium cases */}
      <section id="cases" className="hp-section">
        <div className="hp-container shared-container">
          <div className="hp-section-head">
            <h2>Premium Cases</h2>
            <a className="hp-link" href="#">View all →</a>
          </div>
          <div className="hp-grid-4 hp-reveal-stagger">
            {premium.map((p) => (
              <div className="hp-product" key={p.title}>
                <div className="hp-product-media">
                  <img src={p.img} alt={p.title} loading="lazy" />
                </div>
                <h3>{p.title}</h3>
                <div className="hp-price">{p.price}</div>
                <button className="hp-btn hp-btn-ghost" onClick={() => handleAddCase(p)}>Add to cart</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Yellow sticker band */}
      <section className="hp-sticky-band">
        <div className="hp-sticky-card">
          <h2>STICK IT TO 'EM</h2>
          <p>Slap your story on every surface with limited drop sticker packs.</p>
        </div>
      </section>

      {/* Tech stickers */}
      <section id="stickers" className="hp-section">
        <div className="hp-container shared-container">
          <div className="hp-section-head">
            <h2>Tech Stickers</h2>
            <a className="hp-link" href="/stickers">View all →</a>
          </div>
          <div className="hp-grid-4 hp-reveal-stagger">
            {stickers.map((p) => (
              <div className="hp-product" key={p.title}>
                <div className="hp-product-media">
                  <img src={p.img} alt={p.title} loading="lazy" />
                </div>
                <h3>{p.title}</h3>
                <div className="hp-price">{p.price}</div>
                <button className="hp-btn hp-btn-ghost" onClick={() => window.location.href = "/stickers"}>Add to cart</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curate your space split */}
      <section className="hp-section" style={{ paddingTop: 0 }}>
        <div className="hp-container hp-split-container">
          <div className="hp-split hp-reveal">
            <div className="hp-split-text">
              <h2>Curate your space.</h2>
              <p>Prints, posters, and statement pieces designed to bring your walls to life.</p>
              <button className="hp-btn hp-btn-dark">Shop prints</button>
            </div>
            <div className="hp-split-media">
              <img src={printWall} alt="Wall art" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* Marketplace prints */}
      <section id="posters" className="hp-section" style={{ paddingTop: 0 }}>
        <div className="hp-container shared-container">
          <div className="hp-section-head">
            <h2>Workspace Posters</h2>
            <a className="hp-link" href="#">View all →</a>
          </div>
          <div className="hp-grid-4 hp-reveal-stagger">
            {prints.map((p) => (
              <div className="hp-product" key={p.title}>
                <div className="hp-product-media">
                  <img src={p.img} alt={p.title} loading="lazy" />
                </div>
                <h3>{p.title}</h3>
                <div className="hp-price">{p.price}</div>
                <button className="hp-btn hp-btn-ghost" onClick={() => handleAddPoster(p)}>Add to cart</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Build your signature look — blue band */}
      <section id="customize" className="hp-band hp-band-blue">
        <div className="hp-container hp-band-content">
          <h2>Build Your Signature Look</h2>
          <p>Three simple steps to a setup that's unmistakably yours.</p>
          <button className="hp-btn hp-btn-light">Get started</button>
          <div className="hp-steps">
            <div className="hp-step-card hp-step-card-large" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,.45), rgba(0,0,0,.75)), url(${stepImg1})` }}>
              <span>1</span>
              <h4>Pick your device</h4>
              <p>Choose from hundreds of supported models with perfect-fit precision.</p>
            </div>
            <div className="hp-step-card" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,.45), rgba(0,0,0,.75)), url(${stepImg2})` }}>
              <span>2</span>
              <h4>Choose your style</h4>
              <p>Browse textures, colors, and prints from our curated collections.</p>
            </div>
            <div className="hp-step-card" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,.45), rgba(0,0,0,.75)), url(${stepImg3})` }}>
              <span>3</span>
              <h4>Make it yours</h4>
              <p>Add custom touches and have it shipped fast, straight to your door.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Customizing rugs */}
      <section className="hp-section">
        <div className="hp-container">
          <div className="hp-section-head">
            <h2>Start Customizing Now</h2>
            <a className="hp-link" href="#">View all →</a>
          </div>
          <div className="hp-grid-4 hp-reveal-stagger">
            {rugs.map((p) => (
              <div className="hp-product" key={p.title}>
                <div className="hp-product-media">
                  <img src={p.img} alt={p.title} loading="lazy" />
                </div>
                <h3>{p.title}</h3>
                <div className="hp-price">{p.price}</div>
                <button className="hp-btn hp-btn-ghost">Customize</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted band */}
      <section className="hp-trusted">
        <div className="hp-container">
          <h2>Trusted by over 50,000 creators,<br />developers, and tech enthusiasts.</h2>
        </div>
      </section>

      {/* Track order section */}
      <section id="track" className="hp-section hp-track">
        <div className="hp-container">
          <div className="hp-section-head">
            <h2>Track Your Order</h2>
            <a className="hp-link" href="#">View order status →</a>
          </div>
          <div className="hp-track-card">
            <p>Enter your order number to see live shipping updates, delivery status, and estimated arrival for your gadget customization order.</p>
            <div className="hp-track-form">
              <input type="text" placeholder="Enter order number" />
              <button className="hp-btn hp-btn-primary">Track order</button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="hp-section">
        <div className="hp-container">
          <div className="hp-section-head">
            <h2>Loved by Tech Enthusiasts</h2>
          </div>
          <div className="hp-grid-4 hp-reveal-stagger">
            {[1, 2, 3, 4].map((i) => (
              <div className="hp-testi" key={i}>
                <div className="hp-stars">★★★★★</div>
                <p>"Premium quality, ridiculous attention to detail. My setup has never looked this good."</p>
                <div className="hp-testi-user">
                  <div className="hp-avatar" />
                  <div>
                    <strong>Alex Morgan</strong>
                    <span>Verified buyer</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="hp-footer">
        <div className="hp-container hp-footer-inner">
          <div className="hp-footer-brand">
            <Link to="/" className="hp-footer-logo" aria-label="HorizontalB home">
              <img src={logo} alt="HorizontalB" />
            </Link>
            <p>Premium tech customization and protection.<br />Designed with precision, built for aesthetics.</p>
            <div className="hp-socials">
              <a href="#" aria-label="Twitter"><IoLogoTwitter /></a>
              <a href="#" aria-label="Instagram"><IoLogoInstagram /></a>
              <a href="#" aria-label="YouTube"><IoLogoYoutube /></a>
            </div>
          </div>
          <div className="hp-footer-col">
            <h5>Shop</h5>
            <Link to="/skins">All Skins</Link>
            <Link to="/cases">All Cases</Link>
            <Link to="/screenprotectors">Screen Protectors</Link>
            <Link to="/accessories">Accessories</Link>
            <a href="#">Gift Cards</a>
          </div>
          <div className="hp-footer-col">
            <h5>Support</h5>
            <a href="#">Help Center</a>
            <Link to="/track">Track Order</Link>
            <a href="#">Returns</a>
            <a href="#">Installation Guides</a>
            <a href="#">Contact Us</a>
          </div>
          <div className="hp-footer-col">
            <h5>Company</h5>
            <a href="#about" onClick={(e) => handleScroll(e, "about")}>About Us</a>
            <a href="#">Careers</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
        <div className="hp-container hp-footer-bottom">
          <span>© 2026 HorizontalB. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
