import React, { useState } from "react";
import Header from "../../components/Header";
import "./CategoriesOverview.css";
import spiderComicImg from "../../assets/spider_comic_skin.png";
import budsSkinImg from "../../assets/buds_skin.png";
import chargerSkinImg from "../../assets/charger_skin.png";
import gimbalSkinImg from "../../assets/gimbal_skin.png";

// Premium Unsplash URLs for skins, cases, screen protectors, and accessories
const imgMobileSkin = "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80";
const imgLaptopSkin = "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&auto=format&fit=crop&q=80";
const imgCameraSkin = "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&auto=format&fit=crop&q=80";
const imgConsoleSkin = "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&auto=format&fit=crop&q=80";
const imgGoProSkin = "https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=600&auto=format&fit=crop&q=80";
const imgBudsSkin = budsSkinImg;
const imgCarKeysSkin = "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=600&auto=format&fit=crop&q=80";
const imgChargerSkin = chargerSkinImg;
const imgDroneSkin = "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=600&auto=format&fit=crop&q=80";
const imgGimbalSkin = gimbalSkinImg;
const imgFlashSkin = "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600&auto=format&fit=crop&q=80";

const categoriesData = [
  {
    id: "skins",
    name: "Skins",
    img: spiderComicImg, // Superhero Spider-Man comic skin design
    subtext: "Mobile, Laptop, Camera- Body & Lens, Gaming Console, GoPro, Buds, Car Keys, Chargers, Drone, Gimbal, Flash",
    subcategories: [
      { name: "Mobile", img: imgMobileSkin },
      { name: "Laptop", img: imgLaptopSkin },
      { name: "Camera- Body & Lens", img: imgCameraSkin },
      { name: "Gaming Console", img: imgConsoleSkin },
      { name: "GoPro", img: imgGoProSkin },
      { name: "Buds", img: imgBudsSkin },
      { name: "Car Keys", img: imgCarKeysSkin },
      { name: "Chargers", img: imgChargerSkin },
      { name: "Drone", img: imgDroneSkin },
      { name: "Gimbal", img: imgGimbalSkin },
      { name: "Flash", img: imgFlashSkin }
    ]
  },
  {
    id: "cases",
    name: "Cases",
    img: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&auto=format&fit=crop&q=80", // Hard back case design
    subtext: "Laptop-Mac, Mobiles",
    subcategories: [
      { name: "Laptop-Mac", img: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=600&auto=format&fit=crop&q=80" },
      { name: "Mobiles", img: "https://images.unsplash.com/photo-1605787020600-b9ebd5df1d07?w=800&auto=format&fit=crop&q=80" }
    ]
  },
  {
    id: "screen-protectors",
    name: "Screen Protectors",
    img: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=600&auto=format&fit=crop&q=80", // Phone with screen protector sticking to it
    subtext: "Laptops (Matte, Clear), Mobiles (Matte, Clear, Privacy)",
    subcategories: [
      { name: "Laptops - Matte", img: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&auto=format&fit=crop&q=80" },
      { name: "Laptops - Clear", img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80" },
      { name: "Mobiles - Matte", img: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=600&auto=format&fit=crop&q=80" },
      { name: "Mobiles - Clear", img: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=600&auto=format&fit=crop&q=80" },
      { name: "Mobiles - Privacy", img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80" }
    ]
  },
  {
    id: "accessories",
    name: "Accessories",
    img: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600&auto=format&fit=crop&q=80", // Phone charging accessories (charger and cable design)
    subtext: "Premium add-ons for your devices",
    subcategories: [
      { name: "Chargers", img: "https://images.unsplash.com/photo-1588449668338-d1517689bc7f?w=600&auto=format&fit=crop&q=80" },
      { name: "Cables", img: "https://images.unsplash.com/photo-1588449668338-d1517689bc7f?w=600&auto=format&fit=crop&q=80" },
      { name: "Organizers", img: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&auto=format&fit=crop&q=80" },
      { name: "Pouches", img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&auto=format&fit=crop&q=80" }
    ]
  }
];

export default function CategoriesOverview() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
  };

  const handleBackClick = () => {
    setSelectedCategory(null);
  };

  return (
    <div className="co-page">
      <Header />
      
      <div className="co-container">
        {!selectedCategory ? (
          <>
            <h1 className="co-title">Shop All Categories</h1>
            <p className="co-subtitle">Premium protection and personalization crafted for your everyday gear.</p>
            <div className="co-grid">
              {categoriesData.map((cat) => (
                <div key={cat.id} className="co-card" onClick={() => handleCategoryClick(cat)}>
                  <div className="co-card-img-wrapper">
                    <img src={cat.img} alt={cat.name} className="co-card-img" />
                  </div>
                  <h2 className="co-card-name">{cat.name}</h2>
                  <p className="co-card-desc">{cat.subtext}</p>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="co-subs-wrapper">
            <button className="co-back-btn" onClick={handleBackClick}>← Back to Categories</button>
            <h1 className="co-title">{selectedCategory.name} Subcategories</h1>
            <p className="co-subtitle">Choose a subcategory styling configuration for {selectedCategory.name.toLowerCase()}.</p>
            
            <div className="co-grid">
              {selectedCategory.subcategories.map((sub, index) => (
                <div key={index} className="co-card co-sub-card">
                  <div className="co-card-img-wrapper">
                    <img src={sub.img} alt={sub.name} className="co-card-img" />
                  </div>
                  <h2 className="co-card-name">{sub.name}</h2>
                  <button className="co-shop-btn">Explore Range</button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
