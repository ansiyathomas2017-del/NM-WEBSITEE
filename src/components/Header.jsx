import React from "react";
import { Link, useLocation } from "react-router-dom";
import { IoSearch, IoPersonCircle, IoCart } from "react-icons/io5";
import "./Header.css";

export default function Header() {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <div className="hp-header-wrapper">
      <div className="hp-announce">Free shipping on orders over ₹4,000 — Limited time</div>

      <header className="hp-header">
        <div className="hp-header-inner">
          <Link className="hp-logo" to="/categories">
            <img src="/src/assets/logo.png" alt="IM Logo" className="hp-logo-img" />
          </Link>
          <nav className="hp-nav">
            <Link to="/" className={currentPath === "/" ? "hp-nav-active" : ""}>Home</Link>
            <Link to="/skins" className={currentPath === "/skins" ? "hp-nav-active" : ""}>Skins</Link>
            <Link to="/cases" className={currentPath === "/cases" ? "hp-nav-active" : ""}>Cases</Link>
            <Link to="/screen-protectors" className={currentPath === "/screen-protectors" ? "hp-nav-active" : ""}>Screen Protectors</Link>
            <Link to="/accessories" className={currentPath === "/accessories" ? "hp-nav-active" : ""}>Accessories</Link>
          </nav>
          <div className="hp-header-actions">
            <button className="hp-action-btn">
              <IoSearch className="hp-action-icon" />
              <span>Search</span>
            </button>
            <button className="hp-action-btn">
              <IoPersonCircle className="hp-action-icon" />
              <span>Sign In</span>
            </button>
            <button className="hp-action-btn hp-cart-btn">
              <IoCart className="hp-action-icon" />
              <span className="hp-cart-badge">2</span>
              <span>Cart</span>
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}
