import React from "react";
import { Link, useLocation } from "react-router-dom";
import { IoSearch, IoPersonCircle, IoCart } from "react-icons/io5";
import { useCart } from "../context/CartContext";
import "./Header.css";

export default function Header() {
  const location = useLocation();
  const currentPath = location.pathname;
  const { cartCount } = useCart();

  return (
    <div className="hp-header-wrapper">
      <div className="hp-announce">Free shipping on orders over ₹4,000 — Limited time</div>

      <header className="hp-header">
        <div className="hp-header-inner shared-container">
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
            <Link to="/signin" className="hp-action-btn" style={{ textDecoration: 'none', color: 'inherit' }}>
              <IoPersonCircle className="hp-action-icon" />
              <span>Sign In</span>
            </Link>
            <Link to="/cart" className="hp-action-btn hp-cart-btn">
              <IoCart className="hp-action-icon" />
              {cartCount > 0 && <span className="hp-cart-badge">{cartCount}</span>}
              <span>Cart</span>
            </Link>
          </div>
        </div>
      </header>
    </div>
  );
}
