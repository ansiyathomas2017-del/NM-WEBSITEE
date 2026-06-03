import React, { useState } from "react";
import Header from "../../components/Header";
import "./CategoriesOverview.css";
import laptopProtectorImg from "../../assets/laptop_protector.png";
import mobileProtectorImg from "../../assets/mobile_protector.png";

const categoriesData = [
  {
    id: "skins",
    name: "Skins",
    img: "https://i.pinimg.com/736x/1a/47/38/1a4738d7e2ed83f98e823bf22b7a2503.jpg",
    subtext: "Mobile, Laptop, Camera- Body & Lens, Gaming Console, GoPro, Buds, Car Keys, Chargers, Drone, Gimbal, Flash",
    subcategories: [
      { name: "Mobile", img: "https://i.pinimg.com/736x/1a/47/38/1a4738d7e2ed83f98e823bf22b7a2503.jpg" },
      { name: "Laptop", img: "https://i.pinimg.com/1200x/9f/51/20/9f5120c406d15a19b574c3b54b73d738.jpg" },
      { name: "Camera- Body & Lens", img: "https://i.pinimg.com/736x/52/a7/d1/52a7d1e1087494851f0b1e9ddc60d5d1.jpg" },
      { name: "Gaming Console", img: "https://i.pinimg.com/1200x/47/3a/22/473a2298390f4c994104b5ead6835885.jpg" },
      { name: "GoPro", img: "https://i.pinimg.com/1200x/9f/51/20/9f5120c406d15a19b574c3b54b73d738.jpg" },
      { name: "Buds", img: "https://i.pinimg.com/1200x/81/da/75/81da75891cc81951d8bb07553fdae8a0.jpg" },
      { name: "Car Keys", img: "https://i.pinimg.com/1200x/3e/4a/69/3e4a695e6ef00ec28a70eb7553a1ac84.jpg" },
      { name: "Chargers", img: "https://i.pinimg.com/736x/52/a7/d1/52a7d1e1087494851f0b1e9ddc60d5d1.jpg" },
      { name: "Drone", img: "https://i.pinimg.com/1200x/dc/03/02/dc0302337dcc48b8b95f08bc00d0e9e0.jpg" },
      { name: "Gimbal", img: "https://i.pinimg.com/736x/ff/ff/55/ffff55b0d4bcb546c3a7402949af3f90.jpg" },
      { name: "Flash", img: "https://i.pinimg.com/1200x/2f/00/2c/2f002c723ddd2f5538d0808206e943b4.jpg" }
    ]
  },
  {
    id: "cases",
    name: "Cases",
    img: "https://i.pinimg.com/1200x/47/3a/22/473a2298390f4c994104b5ead6835885.jpg",
    subtext: "Laptop-Mac, Mobiles",
    subcategories: [
      { name: "Laptop-Mac", img: "https://i.pinimg.com/1200x/dc/03/02/dc0302337dcc48b8b95f08bc00d0e9e0.jpg" },
      { name: "Mobiles", img: "https://i.pinimg.com/1200x/47/3a/22/473a2298390f4c994104b5ead6835885.jpg" }
    ]
  },
  {
    id: "screen-protectors",
    name: "Screen Protectors",
    img: mobileProtectorImg,
    subtext: "Laptops (Matte, Clear), Mobiles (Matte, Clear, Privacy)",
    subcategories: [
      { name: "Laptops - Matte", img: laptopProtectorImg },
      { name: "Laptops - Clear", img: laptopProtectorImg },
      { name: "Mobiles - Matte", img: mobileProtectorImg },
      { name: "Mobiles - Clear", img: mobileProtectorImg },
      { name: "Mobiles - Privacy", img: mobileProtectorImg }
    ]
  },
  {
    id: "accessories",
    name: "Accessories",
    img: "https://i.pinimg.com/736x/52/a7/d1/52a7d1e1087494851f0b1e9ddc60d5d1.jpg",
    subtext: "Premium add-ons for your devices",
    subcategories: [
      { name: "Chargers", img: "https://i.pinimg.com/736x/52/a7/d1/52a7d1e1087494851f0b1e9ddc60d5d1.jpg" },
      { name: "Cables", img: "https://i.pinimg.com/736x/52/a7/d1/52a7d1e1087494851f0b1e9ddc60d5d1.jpg" },
      { name: "Organizers", img: "https://i.pinimg.com/736x/52/a7/d1/52a7d1e1087494851f0b1e9ddc60d5d1.jpg" },
      { name: "Pouches", img: "https://i.pinimg.com/736x/52/a7/d1/52a7d1e1087494851f0b1e9ddc60d5d1.jpg" }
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
