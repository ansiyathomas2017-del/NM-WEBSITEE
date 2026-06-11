import { Link, Navigate, useParams } from "react-router-dom";
import { IoArrowForward } from "react-icons/io5";
import Header from "../../components/Header";
import categoryLaptop from "../../assets/category-laptop.png";
import categoryPhone from "../../assets/category-phone.png";
import categoryAudio from "../../assets/category-audio.png";
import categoryCamera from "../../assets/category-camera.png";
import categoryWearable from "../../assets/category-wearable.png";
import categoryAccessories from "../../assets/category-accessories.png";
import laptopSkin from "../../assets/laptop_skin.png";
import mobileProtector from "../screenprotectors/images/e21907f16b4336083204a3ed9c3ec704.jpg";
import budsSkin from "../../assets/buds_skin.png";
import cameraCutout from "../../assets/category-cutouts/camera-cutout.png";
import actionCameraCutout from "../../assets/category-cutouts/action-camera-cutout.png";
import droneCutout from "../../assets/category-cutouts/drone-cutout.png";
import chargerSkin from "../../assets/charger_skin.png";
import watchProtector from "../screenprotectors/images/f5d9d08f21a3da5ea166460e4010cdd9.jpg";
import charger from "../../assets/accessories/gan_charger_image.png";
import cable from "../../assets/accessories/premium_braided_usb_cable.png";
import organizer from "../../assets/accessories/014c2b7df1328758f24a7cd5a990b128.jpg";
import pouch from "../../assets/accessories/tech_organizer_pouch.jpg";
import "./DeviceCategoryPage.css";

const phoneCase = "https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=900&auto=format&fit=crop&q=85";
const laptopCase = "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=900&auto=format&fit=crop&q=85";

const categoryPages = {
  laptops: {
    title: "Laptops",
    description: "Protection and personalization for MacBooks, Windows laptops, and the gear that travels with them.",
    hero: categoryLaptop,
    subcategories: [
      { title: "Laptop Skins", text: "Precision-cut finishes for laptop lids and interiors.", image: laptopSkin, to: "/skins?device=Laptop" },
      { title: "MacBook Cases", text: "Slim shells and rugged protection for MacBook.", image: laptopCase, to: "/cases?category=laptop-Mac" },
      { title: "Windows Laptop Cases", text: "Cases for Dell, Lenovo, HP, and more.", image: categoryLaptop, to: "/cases?category=laptop-Windows" },
      { title: "Laptop Accessories", text: "Chargers, cables, organizers, and carry essentials.", image: charger, to: "/accessories" },
    ],
  },
  phones: {
    title: "Phones",
    description: "Build your everyday phone setup with skins, cases, screen protection, and charging essentials.",
    hero: categoryPhone,
    subcategories: [
      { title: "Phone Skins", text: "Premium textures and designs for popular phones.", image: categoryPhone, to: "/skins?device=Mobile", showcase: "skin" },
      { title: "Phone Cases", text: "Slim, clear, rugged, and wallet-style protection.", image: phoneCase, to: "/cases?category=Mobiles", showcase: "case" },
      { title: "Tempered Glass", text: "Durable glass protection for everyday impacts.", image: mobileProtector, to: "/screenprotectors?filter=Tempered%20Glass&device=Mobile", contain: true, showcase: "glass" },
      { title: "Phone Accessories", text: "Fast chargers, cables, and desk essentials.", image: charger, to: "/accessories" },
    ],
  },
  audio: {
    title: "Audio",
    description: "Personalize your earbuds and keep your listening setup powered, protected, and organized.",
    hero: categoryAudio,
    subcategories: [
      { title: "Earbud Skins", text: "Distinctive wraps for buds and charging cases.", image: budsSkin, to: "/skins?device=Buds" },
      { title: "Charging Cables", text: "Reliable braided cables for daily listening gear.", image: cable, to: "/accessories?category=Cables" },
      { title: "Cable Organizers", text: "Keep audio and charging cables under control.", image: organizer, to: "/accessories?category=Organizers" },
      { title: "Tech Pouches", text: "Carry earbuds, adapters, and cables together.", image: pouch, to: "/accessories?category=Pouches" },
    ],
  },
  cameras: {
    title: "Cameras",
    description: "Protect and personalize cameras, action cams, drones, and creator equipment.",
    hero: categoryCamera,
    subcategories: [
      { title: "Camera Skins", text: "Wrap camera bodies and lenses with a precise fit.", image: cameraCutout, to: "/skins?device=Camera-%20Body%20%26%20Lens", cutout: true, tone: "blue" },
      { title: "GoPro Skins", text: "Compact protection with bold finishes.", image: actionCameraCutout, to: "/skins?device=GoPro", cutout: true, tone: "violet" },
      { title: "Drone Skins", text: "Lightweight style for aerial equipment.", image: droneCutout, to: "/skins?device=Drone", cutout: true, tone: "violet" },
    ],
  },
  wearables: {
    title: "Wearables",
    description: "Small-device protection and accessories for the technology you wear and carry all day.",
    hero: categoryWearable,
    subcategories: [
      { title: "Earbud Skins", text: "Protect and personalize your earbuds case.", image: budsSkin, to: "/skins?device=Buds" },
      { title: "Watch Screen Protectors", text: "Compact glass protection for smartwatch displays.", image: watchProtector, to: "/screenprotectors?device=Watch" },
      { title: "Portable Chargers", text: "Compact power for devices on the move.", image: chargerSkin, to: "/accessories?category=Chargers" },
      { title: "Carry Pouches", text: "Organize wearable chargers and small essentials.", image: pouch, to: "/accessories?category=Pouches" },
    ],
  },
  accessories: {
    title: "Accessories",
    description: "Power, connect, and organize your setup with practical everyday add-ons.",
    hero: categoryAccessories,
    subcategories: [
      { title: "Chargers", text: "Fast GaN chargers for phones, tablets, and laptops.", image: charger, to: "/accessories?category=Chargers" },
      { title: "Cables", text: "Braided charging and data cables built for daily use.", image: cable, to: "/accessories?category=Cables" },
      { title: "Organizers", text: "Simple solutions for tidy desks and travel kits.", image: organizer, to: "/accessories?category=Organizers" },
      { title: "Pouches", text: "Protective storage for tech and small accessories.", image: pouch, to: "/accessories?category=Pouches" },
    ],
  },
};

export default function DeviceCategoryPage() {
  const { categoryId } = useParams();
  const category = categoryPages[categoryId];

  if (!category) return <Navigate to="/" replace />;

  return (
    <div className="dcp-page">
      <Header />
      <main>
        <section className="dcp-hero">
          <div className="dcp-hero-copy">
            <h1>{category.title}</h1>
            <p>{category.description}</p>
          </div>
          <div className="dcp-hero-image">
            <img src={category.hero} alt={category.title} />
          </div>
        </section>

        <section className="dcp-content">
          <div className="dcp-heading">
            <h2>Shop {category.title}</h2>
            <p>Choose a subcategory to see the related collection.</p>
          </div>
          <div className="dcp-grid">
            {category.subcategories.map((subcategory) => (
              <Link className="dcp-card" to={`${subcategory.to}#products`} key={subcategory.title}>
                <div className={`dcp-card-image${subcategory.cutout ? ` dcp-card-image-cutout dcp-card-image-${subcategory.tone}` : ""}${subcategory.contain ? " dcp-card-image-contain" : ""}${subcategory.showcase ? ` dcp-card-image-showcase dcp-card-image-${subcategory.showcase}` : ""}`}>
                  <img src={subcategory.image} alt={subcategory.title} loading="lazy" />
                </div>
                <div className="dcp-card-body">
                  <h3>{subcategory.title}</h3>
                  <p>{subcategory.text}</p>
                  <span>Explore <IoArrowForward /></span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
