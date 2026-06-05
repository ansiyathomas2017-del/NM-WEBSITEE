import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate, useLocation } from "react-router-dom";
import { 
  IoSearch, IoPersonCircle, IoCart, IoChevronUp, IoChevronDown, 
  IoStar, IoCartOutline, IoCheckmarkCircle, IoArrowBack, 
  IoShareOutline, IoHeartOutline, IoChevronForwardOutline 
} from "react-icons/io5";
import Header from "../../components/Header";
import { useCart } from "../../context/CartContext";
import "./skinspage.css";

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
const detailTexture = "https://i.pinimg.com/736x/e4/38/03/e43803bb1d25510695b5c8b64d970832.jpg"; // high-res vinyl detail

const clearTripCase = "https://i.pinimg.com/736x/ff/ff/55/ffff55b0d4bcb546c3a7402949af3f90.jpg";
const aramidCase = "https://i.pinimg.com/1200x/81/da/75/81da75891cc81951d8bb07553fdae8a0.jpg";
const ruggedCase = "https://i.pinimg.com/1200x/58/e6/c3/58e6c36b01d8575a15b99ba8f1d19531.jpg";
const siliconCase = "https://i.pinimg.com/736x/1a/47/38/1a4738d7e2ed83f98e823bf22b7a2503.jpg";
const ipadCase = "https://i.pinimg.com/736x/f7/8c/86/f78c86d61d7404a1a7b355be7993b033.jpg";

const productsDb = {
  "1": {
    id: 1,
    title: "Textured Waves Skin",
    price: 250,
    img: texturedWavesImg,
    rating: 4.8,
    reviews: 712,
    tag: "NEW",
    desc: "A calming pastel green wrap with gorgeous waves that brings a soft, organic aesthetic to your device. Crafted with premium 3M vinyl for a flawless, textured finish.",
    series: "Skins Collection",
    material: "Premium Matte"
  },
  "2": {
    id: 2,
    title: "Alpha Skin",
    price: 250,
    img: matteBlack,
    rating: 4.7,
    reviews: 1342,
    tag: "BESTSELLER",
    desc: "A stealthy, light-absorbing finish that transforms your device. Engineered with premium 3M vinyl, the Alpha skin offers zero bulk, ultimate scratch protection, and an ultra-industrial muted aesthetic.",
    series: "Skins Collection",
    material: "Premium Matte"
  },
  "3": {
    id: 3,
    title: "Galaxy Edge Skin",
    price: 250,
    img: galaxyEdgeImg,
    rating: 4.5,
    reviews: 88,
    tag: null,
    desc: "A warm, energetic matte shade that stands out. Provides superior grip and scratch resistance without compromising your device's original thin silhouette.",
    series: "Skins Collection",
    material: "Premium Matte"
  },
  "4": {
    id: 4,
    title: "The Roar Skin",
    price: 250,
    img: theRoarImg,
    rating: 4.8,
    reviews: 312,
    tag: null,
    desc: "A bold, powerful design with dynamic textures. Offers flawless protection and maximum scratch resistance.",
    series: "Skins Collection",
    material: "Premium Embosed"
  },
  "5": {
    id: 5,
    title: "GTRS Car Skin",
    price: 250,
    img: gtrsCarImg,
    rating: 4.7,
    reviews: 154,
    tag: null,
    desc: "A high-performance carbon fiber wrap inspired by motorsport elements. Scratch-proof, fade-resistant, and styled to match performance trims.",
    series: "Skins Collection",
    material: "Premium Matte"
  },
  "6": {
    id: 6,
    title: "Mustang Racer Skin",
    price: 250,
    img: aramidCase,
    rating: 4.9,
    reviews: 420,
    tag: "HOT",
    desc: "An aggressive, racing-infused style that elevates your device. Crafted with premium high-tactility textured materials.",
    series: "Skins Collection",
    material: "Premium Embosed"
  },
  "7": {
    id: 7,
    title: "Green Mustang Skin",
    price: 250,
    img: siliconCase,
    rating: 4.4,
    reviews: 68,
    tag: null,
    desc: "A vibrant, sporty design for racing enthusiasts. Provides extra grip and keeps the body clean.",
    series: "Skins Collection",
    material: "Plain"
  },
  "8": {
    id: 8,
    title: "BMW Edition Skin",
    price: 250,
    img: clearTripCase,
    rating: 4.6,
    reviews: 198,
    tag: null,
    desc: "A clean and minimalist racing layout that offers premium styling and daily scratch protection.",
    series: "Skins Collection",
    material: "Transparent"
  },
  "9": {
    id: 9,
    title: "Two Dimension Skin",
    price: 250,
    img: detail1,
    rating: 4.5,
    reviews: 74,
    tag: null,
    desc: "A comic-inspired two-dimensional design that adds an eye-catching illustration style to your hardware.",
    series: "Skins Collection",
    material: "Premium Embosed"
  },
  "10": {
    id: 10,
    title: "Fragile Design Skin",
    price: 250,
    img: fragileDesignImg,
    rating: 4.3,
    reviews: 52,
    tag: null,
    desc: "A playful, modern industrial warning label style that offers unique hardware vibes.",
    series: "Skins Collection",
    material: "Plain"
  },
  "11": {
    id: 11,
    title: "Be Kind Skin",
    price: 250,
    img: beKindImg,
    rating: 4.7,
    reviews: 89,
    tag: null,
    desc: "A warm and inviting message-based custom layout that brightens up any piece of tech.",
    series: "Skins Collection",
    material: "Premium Matte"
  },
  "12": {
    id: 12,
    title: "Pink Monster Skin",
    price: 250,
    img: pinkMonsterImg,
    rating: 4.5,
    reviews: 43,
    tag: null,
    desc: "A vibrant monster graphic print that makes your device pop with fun personality.",
    series: "Skins Collection",
    material: "Plain"
  },
  "13": {
    id: 13,
    title: "Ray of Hope Skin",
    price: 250,
    img: concrete,
    rating: 4.2,
    reviews: 31,
    tag: null,
    desc: "A minimal typographic skin offering high-res aesthetics and excellent daily scratch guard.",
    series: "Skins Collection",
    material: "Premium Matte"
  },
  "14": {
    id: 14,
    title: "Lion Pride Skin",
    price: 250,
    img: detail2,
    rating: 4.6,
    reviews: 178,
    tag: null,
    desc: "A majestic vector artwork featuring a lion design that exudes premium craftsmanship.",
    series: "Skins Collection",
    material: "Transparent"
  },
  "15": {
    id: 15,
    title: "Liquid Glossy Skin",
    price: 250,
    img: clearMatte,
    rating: 4.7,
    reviews: 215,
    tag: null,
    desc: "A wavy, fluid chrome design that creates stunning illusions under direct lighting.",
    series: "Skins Collection",
    material: "Premium Embosed"
  },
  "16": {
    id: 16,
    title: "Bruce Lee Inspired Edition Skin",
    price: 250,
    img: ruggedCase,
    rating: 4.5,
    reviews: 124,
    tag: null,
    desc: "A legendary yellow/black layout celebrating the philosophy and form of martial arts.",
    series: "Skins Collection",
    material: "Plain"
  },
  "17": {
    id: 17,
    title: "Everything Circuit Edition Skin",
    price: 250,
    img: ipadCase,
    rating: 4.4,
    reviews: 58,
    tag: null,
    desc: "A complex schematic blueprint that shows the internal layouts and electronic pathways.",
    series: "Skins Collection",
    material: "Transparent"
  },
  "18": {
    id: 18,
    title: "Concept One Skin",
    price: 250,
    img: honeycomb,
    rating: 4.5,
    reviews: 289,
    tag: null,
    desc: "A futuristic grid pattern with structural depth. Offers a highly tactile grip and premium style.",
    series: "Skins Collection",
    material: "Premium Embosed"
  },
  "19": {
    id: 19,
    title: "M Sports Skin",
    price: 250,
    img: titanium,
    rating: 4.6,
    reviews: 155,
    tag: "NEW",
    desc: "A dynamic sports design featuring classic tri-color styling stripes and carbon backing.",
    series: "Skins Collection",
    material: "Premium Matte"
  },
  "20": {
    id: 20,
    title: "Metrical Topographic Map Skin",
    price: 250,
    img: concrete,
    rating: 4.7,
    reviews: 192,
    tag: null,
    desc: "Clean geographical contour maps printed on ultra-durable matte materials.",
    series: "Skins Collection",
    material: "Plain"
  },
  "21": {
    id: 21,
    title: "Sports Edition Skin",
    price: 250,
    img: ruggedCase,
    rating: 4.6,
    reviews: 112,
    tag: null,
    desc: "A heavy-duty theme for sports fans, featuring modern styling accents and a soft-grip finish.",
    series: "Skins Collection",
    material: "Premium Matte"
  },
  "22": {
    id: 22,
    title: "Rider - Custom Name Skins",
    price: 275,
    img: aramidCase,
    rating: 4.8,
    reviews: 210,
    tag: "HOT",
    desc: "A customizable wrap where you can add your own racing number or custom name tag overlay.",
    series: "Skins Collection",
    material: "Premium Embosed"
  },
  "23": {
    id: 23,
    title: "Formula Fans Special Edition Skin",
    price: 300,
    img: carbonFiber,
    rating: 4.9,
    reviews: 320,
    tag: "HOT",
    desc: "A high-performance limited carbon wrap commemorating motorsport tracks around the world.",
    series: "Skins Collection",
    material: "Premium Embosed"
  },
  "24": {
    id: 24,
    title: "Spider Comic Edition Skin",
    price: 299,
    img: spiderComicImg,
    rating: 4.9,
    reviews: 245,
    tag: "HOT",
    desc: "A bold comic-book halftone illustration of Spider-Man printed on premium textured vinyl. Detailed ink lines, dot-shading, and vibrant red-blue tones bring your device to life with superhero energy.",
    series: "Skins Collection",
    material: "Premium Embosed"
  },
  "25": {
    id: 25,
    title: "Artificial Intelligence Skin",
    price: 250,
    img: clearMatte,
    rating: 4.6,
    reviews: 130,
    tag: null,
    desc: "Neural network designs and glowing motherboard nodes printed on premium frosted vinyl.",
    series: "Skins Collection",
    material: "Transparent"
  }
};

const similarSkins = [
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
  const product = productsDb[id] || productsDb["2"];
  
  // States
  const [activeImg, setActiveImg] = useState(product.img);
  const [coverage, setCoverage] = useState("full"); // standard or full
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
    setCoverage("full");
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
    const extra = coverage === "full" ? 400 : 0;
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

            {/* Device Brand & Model Selectors */}
            <div className="spd-config-item">
              <label className="spd-config-label">
                Device Brand <span className="spd-important-star">*</span>
              </label>
              <div className="spd-select-wrapper" style={{ marginTop: '8px' }}>
                <select 
                  className="spd-select"
                  value={selectedBrand}
                  onChange={(e) => handleBrandChange(e.target.value)}
                  required
                >
                  <option value="">-- Please select --</option>
                  {Object.keys(brandModelsMap).map((brand) => (
                    <option key={brand} value={brand}>{brand}</option>
                  ))}
                </select>
                <IoChevronDown className="spd-select-icon" />
              </div>
            </div>

            <div className="spd-config-item">
              <label className="spd-config-label">
                Device Model <span className="spd-important-star">*</span>
              </label>
              <div className="spd-select-wrapper" style={{ marginTop: '8px' }}>
                <select
                  className="spd-select"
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
                <IoChevronDown className="spd-select-icon" />
              </div>
            </div>

            {isCustomModel && (
              <div className="spd-config-item spd-fade-in">
                <label className="spd-config-label">
                  Specify Model <span className="spd-important-star">*</span>
                </label>
                <input
                  type="text"
                  className="spd-device-input"
                  style={{ marginTop: '8px' }}
                  placeholder="e.g. Redmi Note 12 Pro"
                  value={customModelText}
                  onChange={(e) => handleCustomModelTextChange(e.target.value)}
                  required
                />
              </div>
            )}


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
              <div className="spd-shelf-card" key={p.id} onClick={() => navigate(`/skins/${p.id}?category=${categoryParam}`)}>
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
                    addToCart({ ...p, price: p.price.replace(/[^\d]/g, "") }, 1, { type: 'skin', brand: selectedBrand, model: selectedModel, coverage: 'standard' });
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
