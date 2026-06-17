import React, { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { IoCartOutline, IoClose, IoStar, IoChevronBack, IoChevronUp, IoChevronDown } from "react-icons/io5";
import { useCart } from "../../context/CartContext";
import "./CategoriesOverview.css";
import spiderComicImg from "../../assets/spider_comic_skin.png";
import budsSkinImg from "../../assets/buds_skin.png";
import chargerSkinImg from "../../assets/charger_skin.png";
import gimbalSkinImg from "../../assets/gimbal_skin.png";
import texturedWavesImg from "../../assets/textured_waves_skin.png";
import galaxyEdgeImg from "../../assets/galaxy_edge_skin.png";
import theRoarImg from "../../assets/the_roar_skin.png";
import gtrsCarImg from "../../assets/gtrs_car_skin.png";
import fragileDesignImg from "../../assets/fragile_design_skin.png";
import beKindImg from "../../assets/be_kind_skin.png";
import pinkMonsterImg from "../../assets/pink_monster_skin.png";
import cameraSkinImg from "../../assets/camera_skin.png";
import consoleSkinImg from "../../assets/console_skin.png";
import goproSkinImg from "../../assets/gopro_skin.png";
import carKeysImg from "../../assets/car_keys.png";
import droneSkinImg from "../../assets/drone_skin.png";
import flashSkinImg from "../../assets/flash_skin.png";
import laptopSkinImg from "../../assets/laptop_skin.png";

// Premium Unsplash URLs for category cards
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

// Material types for filtering
const materialTypes = ["Transparent", "Plain", "Premium Matte", "Premium Embossed"];

// ── Explore Range Products per Subcategory ──
// Each subcategory gets 8 skin products covering all 4 material types
const exploreRangeData = {
  "Mobile": [
    { id: 101, title: "Textured Waves – Mobile Skin", price: "₹250", img: texturedWavesImg, rating: 4.8, reviews: 712, material: "Premium Matte" },
    { id: 102, title: "Galaxy Edge – Mobile Skin", price: "₹250", img: galaxyEdgeImg, rating: 4.5, reviews: 88, material: "Premium Matte" },
    { id: 103, title: "The Roar – Mobile Skin", price: "₹299", img: theRoarImg, rating: 4.8, reviews: 312, material: "Premium Embossed" },
    { id: 104, title: "Spider Comic – Mobile Skin", price: "₹299", img: spiderComicImg, rating: 4.9, reviews: 245, material: "Premium Embossed" },
    { id: 105, title: "GTRS Car – Mobile Skin", price: "₹250", img: gtrsCarImg, rating: 4.7, reviews: 154, material: "Plain" },
    { id: 106, title: "Be Kind – Mobile Skin", price: "₹250", img: beKindImg, rating: 4.7, reviews: 89, material: "Plain" },
    { id: 107, title: "Clear Shield – Mobile Skin", price: "₹199", img: fragileDesignImg, rating: 4.4, reviews: 67, material: "Transparent" },
    { id: 108, title: "Ultra Clear – Mobile Skin", price: "₹199", img: pinkMonsterImg, rating: 4.3, reviews: 42, material: "Transparent" },
  ],
  "Laptop": [
    { id: 201, title: "Carbon Fiber – Laptop Skin", price: "₹499", img: laptopSkinImg, rating: 4.7, reviews: 431, material: "Premium Matte" },
    { id: 202, title: "Fragile Design – Laptop Skin", price: "₹499", img: fragileDesignImg, rating: 4.3, reviews: 52, material: "Plain" },
    { id: 203, title: "Be Kind – Laptop Skin", price: "₹499", img: beKindImg, rating: 4.7, reviews: 89, material: "Premium Matte" },
    { id: 204, title: "Pink Monster – Laptop Skin", price: "₹499", img: pinkMonsterImg, rating: 4.5, reviews: 43, material: "Plain" },
    { id: 205, title: "Galaxy Edge – Laptop Skin", price: "₹499", img: galaxyEdgeImg, rating: 4.5, reviews: 88, material: "Premium Embossed" },
    { id: 206, title: "The Roar – Laptop Skin", price: "₹549", img: theRoarImg, rating: 4.8, reviews: 178, material: "Premium Embossed" },
    { id: 207, title: "Clear Matte – Laptop Skin", price: "₹399", img: texturedWavesImg, rating: 4.4, reviews: 56, material: "Transparent" },
    { id: 208, title: "Ultra Thin Clear – Laptop Skin", price: "₹399", img: gtrsCarImg, rating: 4.3, reviews: 34, material: "Transparent" },
  ],
  "Camera- Body & Lens": [
    { id: 301, title: "Matte Black – Camera Skin", price: "₹399", img: cameraSkinImg, rating: 4.6, reviews: 198, material: "Premium Matte" },
    { id: 302, title: "Carbon Fiber – Camera Skin", price: "₹399", img: texturedWavesImg, rating: 4.8, reviews: 156, material: "Premium Embossed" },
    { id: 303, title: "Camo Pattern – Camera Skin", price: "₹399", img: theRoarImg, rating: 4.5, reviews: 72, material: "Premium Embossed" },
    { id: 304, title: "Woodgrain – Camera Skin", price: "₹399", img: fragileDesignImg, rating: 4.4, reviews: 48, material: "Plain" },
    { id: 305, title: "Stealth Edition – Camera Skin", price: "₹449", img: gtrsCarImg, rating: 4.7, reviews: 112, material: "Premium Matte" },
    { id: 306, title: "Solid Black – Camera Skin", price: "₹349", img: beKindImg, rating: 4.3, reviews: 38, material: "Plain" },
    { id: 307, title: "Clear Pro – Camera Skin", price: "₹349", img: galaxyEdgeImg, rating: 4.5, reviews: 55, material: "Transparent" },
    { id: 308, title: "Crystal Guard – Camera Skin", price: "₹349", img: spiderComicImg, rating: 4.4, reviews: 29, material: "Transparent" },
  ],
  "Gaming Console": [
    { id: 401, title: "Spider Comic – Console Skin", price: "₹599", img: consoleSkinImg, rating: 4.9, reviews: 320, material: "Premium Embossed" },
    { id: 402, title: "Galaxy Edge – Console Skin", price: "₹599", img: galaxyEdgeImg, rating: 4.5, reviews: 88, material: "Premium Matte" },
    { id: 403, title: "The Roar – Console Skin", price: "₹599", img: theRoarImg, rating: 4.8, reviews: 210, material: "Premium Embossed" },
    { id: 404, title: "Matte Black – Console Skin", price: "₹499", img: texturedWavesImg, rating: 4.6, reviews: 155, material: "Premium Matte" },
    { id: 405, title: "Pink Monster – Console Skin", price: "₹599", img: pinkMonsterImg, rating: 4.5, reviews: 43, material: "Plain" },
    { id: 406, title: "Retro Classic – Console Skin", price: "₹499", img: fragileDesignImg, rating: 4.4, reviews: 67, material: "Plain" },
    { id: 407, title: "Clear Shield – Console Skin", price: "₹449", img: beKindImg, rating: 4.3, reviews: 38, material: "Transparent" },
    { id: 408, title: "Crystal Pro – Console Skin", price: "₹449", img: gtrsCarImg, rating: 4.5, reviews: 52, material: "Transparent" },
  ],
  "GoPro": [
    { id: 501, title: "Camo Pattern – GoPro Skin", price: "₹299", img: goproSkinImg, rating: 4.7, reviews: 124, material: "Premium Matte" },
    { id: 502, title: "Carbon Fiber – GoPro Skin", price: "₹299", img: texturedWavesImg, rating: 4.6, reviews: 98, material: "Premium Embossed" },
    { id: 503, title: "Matte Black – GoPro Skin", price: "₹249", img: gtrsCarImg, rating: 4.5, reviews: 76, material: "Premium Matte" },
    { id: 504, title: "Neon Edge – GoPro Skin", price: "₹299", img: galaxyEdgeImg, rating: 4.8, reviews: 68, material: "Premium Embossed" },
    { id: 505, title: "Stealth Edition – GoPro Skin", price: "₹349", img: theRoarImg, rating: 4.7, reviews: 54, material: "Plain" },
    { id: 506, title: "Solid Color – GoPro Skin", price: "₹199", img: beKindImg, rating: 4.3, reviews: 32, material: "Plain" },
    { id: 507, title: "Clear Guard – GoPro Skin", price: "₹199", img: fragileDesignImg, rating: 4.4, reviews: 41, material: "Transparent" },
    { id: 508, title: "Ultra Clear – GoPro Skin", price: "₹199", img: pinkMonsterImg, rating: 4.2, reviews: 25, material: "Transparent" },
  ],
  "Buds": [
    { id: 601, title: "Marble Finish – Buds Skin", price: "₹199", img: budsSkinImg, rating: 4.8, reviews: 412, material: "Premium Matte" },
    { id: 602, title: "Carbon Fiber – Buds Skin", price: "₹199", img: texturedWavesImg, rating: 4.6, reviews: 178, material: "Premium Embossed" },
    { id: 603, title: "Galaxy Edge – Buds Skin", price: "₹199", img: galaxyEdgeImg, rating: 4.5, reviews: 92, material: "Premium Embossed" },
    { id: 604, title: "Pink Monster – Buds Skin", price: "₹199", img: pinkMonsterImg, rating: 4.4, reviews: 67, material: "Plain" },
    { id: 605, title: "Stealth Black – Buds Skin", price: "₹249", img: beKindImg, rating: 4.7, reviews: 145, material: "Premium Matte" },
    { id: 606, title: "Solid White – Buds Skin", price: "₹149", img: fragileDesignImg, rating: 4.3, reviews: 55, material: "Plain" },
    { id: 607, title: "Clear Shell – Buds Skin", price: "₹149", img: theRoarImg, rating: 4.4, reviews: 38, material: "Transparent" },
    { id: 608, title: "Ultra Thin – Buds Skin", price: "₹149", img: gtrsCarImg, rating: 4.2, reviews: 22, material: "Transparent" },
  ],
  "Car Keys": [
    { id: 701, title: "Carbon Fiber – Car Key Skin", price: "₹199", img: carKeysImg, rating: 4.6, reviews: 89, material: "Premium Embossed" },
    { id: 702, title: "Matte Black – Car Key Skin", price: "₹199", img: texturedWavesImg, rating: 4.5, reviews: 76, material: "Premium Matte" },
    { id: 703, title: "Woodgrain – Car Key Skin", price: "₹199", img: fragileDesignImg, rating: 4.4, reviews: 42, material: "Plain" },
    { id: 704, title: "Brushed Metal – Car Key Skin", price: "₹249", img: gtrsCarImg, rating: 4.7, reviews: 58, material: "Premium Matte" },
    { id: 705, title: "Chrome Edition – Car Key Skin", price: "₹299", img: galaxyEdgeImg, rating: 4.8, reviews: 34, material: "Premium Embossed" },
    { id: 706, title: "Solid Color – Car Key Skin", price: "₹149", img: beKindImg, rating: 4.3, reviews: 28, material: "Plain" },
    { id: 707, title: "Clear Shield – Car Key Skin", price: "₹149", img: theRoarImg, rating: 4.4, reviews: 19, material: "Transparent" },
    { id: 708, title: "Ultra Clear – Car Key Skin", price: "₹149", img: pinkMonsterImg, rating: 4.2, reviews: 15, material: "Transparent" },
  ],
  "Chargers": [
    { id: 801, title: "Matte Black – Charger Skin", price: "₹149", img: chargerSkinImg, rating: 4.5, reviews: 112, material: "Premium Matte" },
    { id: 802, title: "Carbon Fiber – Charger Skin", price: "₹149", img: texturedWavesImg, rating: 4.6, reviews: 87, material: "Premium Embossed" },
    { id: 803, title: "Neon Edge – Charger Skin", price: "₹149", img: galaxyEdgeImg, rating: 4.4, reviews: 54, material: "Premium Matte" },
    { id: 804, title: "Woodgrain – Charger Skin", price: "₹149", img: fragileDesignImg, rating: 4.3, reviews: 38, material: "Plain" },
    { id: 805, title: "The Roar – Charger Skin", price: "₹199", img: theRoarImg, rating: 4.7, reviews: 67, material: "Premium Embossed" },
    { id: 806, title: "Solid White – Charger Skin", price: "₹99", img: beKindImg, rating: 4.2, reviews: 31, material: "Plain" },
    { id: 807, title: "Clear Guard – Charger Skin", price: "₹99", img: gtrsCarImg, rating: 4.3, reviews: 24, material: "Transparent" },
    { id: 808, title: "Crystal Shield – Charger Skin", price: "₹99", img: pinkMonsterImg, rating: 4.1, reviews: 18, material: "Transparent" },
  ],
  "Drone": [
    { id: 901, title: "Camo Pattern – Drone Skin", price: "₹399", img: droneSkinImg, rating: 4.7, reviews: 98, material: "Premium Matte" },
    { id: 902, title: "Carbon Fiber – Drone Skin", price: "₹399", img: texturedWavesImg, rating: 4.6, reviews: 76, material: "Premium Embossed" },
    { id: 903, title: "Stealth Black – Drone Skin", price: "₹349", img: gtrsCarImg, rating: 4.5, reviews: 54, material: "Premium Matte" },
    { id: 904, title: "Galaxy Edge – Drone Skin", price: "₹399", img: galaxyEdgeImg, rating: 4.8, reviews: 42, material: "Premium Embossed" },
    { id: 905, title: "The Roar – Drone Skin", price: "₹449", img: theRoarImg, rating: 4.7, reviews: 68, material: "Plain" },
    { id: 906, title: "Solid Gray – Drone Skin", price: "₹299", img: fragileDesignImg, rating: 4.3, reviews: 29, material: "Plain" },
    { id: 907, title: "Clear Pro – Drone Skin", price: "₹299", img: beKindImg, rating: 4.4, reviews: 35, material: "Transparent" },
    { id: 908, title: "Ultra Clear – Drone Skin", price: "₹299", img: pinkMonsterImg, rating: 4.2, reviews: 21, material: "Transparent" },
  ],
  "Gimbal": [
    { id: 1001, title: "Matte Black – Gimbal Skin", price: "₹249", img: gimbalSkinImg, rating: 4.5, reviews: 56, material: "Premium Matte" },
    { id: 1002, title: "Carbon Fiber – Gimbal Skin", price: "₹249", img: texturedWavesImg, rating: 4.6, reviews: 43, material: "Premium Embossed" },
    { id: 1003, title: "Camo Pattern – Gimbal Skin", price: "₹249", img: theRoarImg, rating: 4.4, reviews: 31, material: "Premium Embossed" },
    { id: 1004, title: "Galaxy Edge – Gimbal Skin", price: "₹249", img: galaxyEdgeImg, rating: 4.7, reviews: 28, material: "Premium Matte" },
    { id: 1005, title: "Woodgrain – Gimbal Skin", price: "₹249", img: fragileDesignImg, rating: 4.3, reviews: 22, material: "Plain" },
    { id: 1006, title: "Solid Color – Gimbal Skin", price: "₹199", img: beKindImg, rating: 4.2, reviews: 18, material: "Plain" },
    { id: 1007, title: "Clear Shield – Gimbal Skin", price: "₹199", img: gtrsCarImg, rating: 4.3, reviews: 15, material: "Transparent" },
    { id: 1008, title: "Ultra Clear – Gimbal Skin", price: "₹199", img: pinkMonsterImg, rating: 4.1, reviews: 11, material: "Transparent" },
  ],
  "Flash": [
    { id: 1101, title: "Matte Black – Flash Skin", price: "₹199", img: flashSkinImg, rating: 4.5, reviews: 45, material: "Premium Matte" },
    { id: 1102, title: "Carbon Fiber – Flash Skin", price: "₹199", img: texturedWavesImg, rating: 4.6, reviews: 38, material: "Premium Embossed" },
    { id: 1103, title: "Stealth Edition – Flash Skin", price: "₹199", img: gtrsCarImg, rating: 4.4, reviews: 27, material: "Premium Embossed" },
    { id: 1104, title: "Galaxy Edge – Flash Skin", price: "₹249", img: galaxyEdgeImg, rating: 4.7, reviews: 19, material: "Premium Matte" },
    { id: 1105, title: "The Roar – Flash Skin", price: "₹249", img: theRoarImg, rating: 4.8, reviews: 32, material: "Plain" },
    { id: 1106, title: "Solid White – Flash Skin", price: "₹149", img: beKindImg, rating: 4.2, reviews: 14, material: "Plain" },
    { id: 1107, title: "Clear Guard – Flash Skin", price: "₹149", img: fragileDesignImg, rating: 4.3, reviews: 11, material: "Transparent" },
    { id: 1108, title: "Crystal Shield – Flash Skin", price: "₹149", img: pinkMonsterImg, rating: 4.1, reviews: 8, material: "Transparent" },
  ],
  "Laptop-Mac": [
    { id: 1201, title: "Clear Shield – Mac Case", price: "₹999", img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80", rating: 4.7, reviews: 156, material: "Transparent" },
    { id: 1202, title: "Matte Black – Mac Case", price: "₹1299", img: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=600&q=80", rating: 4.8, reviews: 245, material: "Premium Matte" },
    { id: 1203, title: "Carbon Fiber – Mac Case", price: "₹1499", img: texturedWavesImg, rating: 4.9, reviews: 312, material: "Premium Embossed" },
    { id: 1204, title: "Solid Color – Mac Case", price: "₹899", img: fragileDesignImg, rating: 4.5, reviews: 89, material: "Plain" },
  ],
  "Mobiles": [
    { id: 1301, title: "Clear Grip – Mobile Case", price: "₹499", img: "https://images.unsplash.com/photo-1605787020600-b9ebd5df1d07?w=600&q=80", rating: 4.6, reviews: 421, material: "Transparent" },
    { id: 1302, title: "Liquid Silicone – Mobile Case", price: "₹599", img: galaxyEdgeImg, rating: 4.8, reviews: 534, material: "Plain" },
    { id: 1303, title: "Aramid Fiber – Mobile Case", price: "₹1499", img: theRoarImg, rating: 4.9, reviews: 128, material: "Premium Embossed" },
    { id: 1304, title: "Matte Shield – Mobile Case", price: "₹699", img: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&q=80", rating: 4.7, reviews: 256, material: "Premium Matte" },
  ],
  "Laptops - Matte": [
    { id: 1401, title: "Matte Screen Guard – Laptop", price: "₹899", img: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&q=80", rating: 4.6, reviews: 210, material: "Premium Matte" },
  ],
  "Laptops - Clear": [
    { id: 1501, title: "HD Clear Guard – Laptop", price: "₹799", img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80", rating: 4.5, reviews: 185, material: "Transparent" },
  ],
  "Mobiles - Matte": [
    { id: 1601, title: "Matte Glass – Mobile", price: "₹399", img: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=600&q=80", rating: 4.7, reviews: 342, material: "Premium Matte" },
  ],
  "Mobiles - Clear": [
    { id: 1701, title: "Tempered Glass – Mobile", price: "₹299", img: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=600&q=80", rating: 4.8, reviews: 890, material: "Transparent" },
  ],
  "Mobiles - Privacy": [
    { id: 1801, title: "Privacy Glass – Mobile", price: "₹499", img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&q=80", rating: 4.6, reviews: 456, material: "Premium Embossed" },
  ],
  "Chargers": [
    { id: 1901, title: "65W GaN Fast Charger", price: "₹1999", img: "https://images.unsplash.com/photo-1588449668338-d1517689bc7f?w=600&q=80", rating: 4.8, reviews: 924, material: "Plain" },
  ],
  "Cables": [
    { id: 2001, title: "Premium Braided Cable", price: "₹799", img: "https://images.unsplash.com/photo-1588449668338-d1517689bc7f?w=600&q=80", rating: 4.7, reviews: 431, material: "Premium Embossed" },
  ],
  "Organizers": [
    { id: 2101, title: "Cable Organizer", price: "₹499", img: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&q=80", rating: 4.5, reviews: 186, material: "Plain" },
  ],
  "Pouches": [
    { id: 2201, title: "Tech Organizer Pouch", price: "₹1499", img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80", rating: 4.6, reviews: 212, material: "Premium Matte" },
  ]
};

const categoriesData = [
  {
    id: "skins",
    name: "Skins",
    to: "/skins",
    img: spiderComicImg,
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
    to: "/cases",
    img: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&auto=format&fit=crop&q=80",
    subtext: "Laptop-Mac, Mobiles",
    subcategories: [
      { name: "Laptop-Mac", img: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=600&auto=format&fit=crop&q=80" },
      { name: "Mobiles", img: "https://images.unsplash.com/photo-1605787020600-b9ebd5df1d07?w=800&auto=format&fit=crop&q=80" }
    ]
  },
  {
    id: "screen-protectors",
    name: "Screen Protectors",
    to: "/screenprotectors",
    img: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=600&auto=format&fit=crop&q=80",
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
    to: "/accessories",
    img: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600&auto=format&fit=crop&q=80",
    subtext: "Premium add-ons for your devices",
    subcategories: [
      { name: "Chargers", img: "https://images.unsplash.com/photo-1588449668338-d1517689bc7f?w=600&auto=format&fit=crop&q=80" },
      { name: "Cables", img: "https://images.unsplash.com/photo-1588449668338-d1517689bc7f?w=600&auto=format&fit=crop&q=80" },
      { name: "Organizers", img: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&auto=format&fit=crop&q=80" },
      { name: "Pouches", img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&auto=format&fit=crop&q=80" }
    ]
  }
];

function Stars({ rating, reviews }) {
  return (
    <div className="co-stars-row">
      <span className="co-stars">{"★".repeat(Math.round(rating))}</span>
      <span className="co-rating-text">{rating}</span>
      <span className="co-review-count">({reviews})</span>
    </div>
  );
}

export default function CategoriesOverview() {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [exploreSubcategory, setExploreSubcategory] = useState(null);
  const [toastMessage, setToastMessage] = useState("");
  const [selectedMaterials, setSelectedMaterials] = useState([]);
  const [materialsOpen, setMaterialsOpen] = useState(true);

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setExploreSubcategory(null);
    setSelectedMaterials([]);
  };

  const handleBackClick = () => {
    if (exploreSubcategory) {
      setExploreSubcategory(null);
      setSelectedMaterials([]);
    } else {
      setSelectedCategory(null);
    }
  };

  const handleExploreRange = (subcategoryName) => {
    setExploreSubcategory(subcategoryName);
    setSelectedMaterials([]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleMaterialToggle = (material) => {
    if (selectedMaterials.includes(material)) {
      setSelectedMaterials(selectedMaterials.filter((m) => m !== material));
    } else {
      setSelectedMaterials([...selectedMaterials, material]);
    }
  };

  const handleAddToCart = (product, subcategoryName) => {
    const added = addToCart(product, 1, {
      brand: subcategoryName,
      model: product.title,
      type: "skin"
    });
    if (!added) return;
    setToastMessage(`Added "${product.title}" to cart!`);
    setTimeout(() => setToastMessage(""), 3000);
  };

  const allRangeProducts = exploreSubcategory ? (exploreRangeData[exploreSubcategory] || []) : [];
  const rangeProducts = allRangeProducts.filter((p) =>
    selectedMaterials.length === 0 || selectedMaterials.includes(p.material)
  );

  return (
    <div className="co-page">
      <Header />

      {/* Toast */}
      {toastMessage && (
        <div className="co-toast">
          <span>✓</span> {toastMessage}
        </div>
      )}
      
      <div className="co-container">
        {/* ── Level 1: All Categories ── */}
        {!selectedCategory ? (
          <>
            <h1 className="co-title">Shop All Categories</h1>
            <p className="co-subtitle">Premium protection and personalization crafted for your everyday gear.</p>
            <div className="co-grid">
              {categoriesData.map((cat) => (
                <Link key={cat.id} className="co-card" to={cat.to}>
                  <div className="co-card-img-wrapper">
                    <img src={cat.img} alt={cat.name} className="co-card-img" />
                  </div>
                  <h2 className="co-card-name">{cat.name}</h2>
                  <p className="co-card-desc">{cat.subtext}</p>
                </Link>
              ))}
            </div>
          </>
        ) : !exploreSubcategory ? (
          /* ── Level 2: Subcategories ── */
          <div className="co-subs-wrapper">
            <button className="co-back-btn" onClick={handleBackClick}>
              <IoChevronBack /> Back to Categories
            </button>
            <h1 className="co-title">{selectedCategory.name}</h1>
            <p className="co-subtitle">Choose a subcategory to explore the range of {selectedCategory.name.toLowerCase()}.</p>
            
            <div className="co-grid">
              {selectedCategory.subcategories.map((sub, index) => (
                <div key={index} className="co-card co-sub-card">
                  <div className="co-card-img-wrapper">
                    <img src={sub.img} alt={sub.name} className="co-card-img" />
                  </div>
                  <h2 className="co-card-name">{sub.name}</h2>
                  <button
                    className="co-shop-btn"
                    onClick={() => handleExploreRange(sub.name)}
                  >
                    Explore Range
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* ── Level 3: Explore Range (Product Grid with Sidebar) ── */
          <div className="co-explore-wrapper">
            <button className="co-back-btn" onClick={handleBackClick}>
              <IoChevronBack /> Back to {selectedCategory.name}
            </button>

            <div className="co-explore-header">
              <h1 className="co-title">{exploreSubcategory} Skins</h1>
              <p className="co-subtitle">
                Premium skins designed for your {exploreSubcategory.toLowerCase()}. Ultra-precise wraps with flawless fit.
              </p>
            </div>

            <div className="co-explore-layout">
              {/* ── Sidebar Filters ── */}
              <aside className="co-explore-sidebar">
                <div className="co-explore-filter-group">
                  <div className="co-explore-filter-head" onClick={() => setMaterialsOpen(!materialsOpen)}>
                    <h4>Materials</h4>
                    {materialsOpen ? <IoChevronUp className="co-explore-caret" /> : <IoChevronDown className="co-explore-caret" />}
                  </div>
                  <div className={`co-explore-chip-group ${materialsOpen ? "co-explore-filter-open" : "co-explore-filter-closed"}`}>
                    {materialTypes.map((m) => {
                      const isActive = selectedMaterials.includes(m);
                      const count = allRangeProducts.filter((p) => p.material === m).length;
                      return (
                        <button
                          key={m}
                          className={`co-explore-chip ${isActive ? "co-explore-chip-active" : ""}`}
                          onClick={() => handleMaterialToggle(m)}
                        >
                          {m} <span className="co-explore-chip-count">({count})</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {selectedMaterials.length > 0 && (
                  <button
                    className="co-explore-clear-filters"
                    onClick={() => setSelectedMaterials([])}
                  >
                    Clear Filters
                  </button>
                )}

                <div className="co-explore-sidebar-info">
                  <span className="co-explore-sidebar-count">{rangeProducts.length}</span> of {allRangeProducts.length} skins
                </div>
              </aside>

              {/* ── Product Grid ── */}
              <div className="co-explore-main">
                {rangeProducts.length > 0 ? (
                  <div className="co-explore-grid">
                    {rangeProducts.map((product) => (
                      <div key={product.id} className="co-explore-card">
                        <div className="co-explore-card-img-wrapper">
                          <span className="co-explore-material-tag">{product.material}</span>
                          <img src={product.img} alt={product.title} className="co-explore-card-img" />
                        </div>
                        <div className="co-explore-card-body">
                          <Stars rating={product.rating} reviews={product.reviews} />
                          <h3 className="co-explore-card-title">{product.title}</h3>
                          <div className="co-explore-card-price">{product.price}</div>
                          <div className="co-explore-card-actions">
                            <button
                              className="co-explore-add-btn"
                              onClick={() => handleAddToCart(product, exploreSubcategory)}
                            >
                              <IoCartOutline /> Add to Cart
                            </button>
                            <Link to={`/skins/${product.id}?category=${exploreSubcategory}`} className="co-explore-view-btn">
                              View Details
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="co-explore-empty">
                    <h3>No skins found for the selected materials</h3>
                    <p>Try selecting different materials or clear the filters.</p>
                    <button className="co-explore-reset-btn" onClick={() => setSelectedMaterials([])}>
                      Reset Filters
                    </button>
                  </div>
                )}

                <div className="co-explore-cta">
                  <Link to="/skins" className="co-explore-cta-btn">
                    View All Skins →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
