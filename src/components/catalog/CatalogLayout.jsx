import React from "react";
import { IoCheckmarkCircle } from "react-icons/io5";
import Header from "../Header";
import "./catalog.css";

export default function CatalogLayout({ children, toastMessage }) {
  return (
    <div className="catalog">
      <Header />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="catalog-toast">
          <IoCheckmarkCircle className="catalog-toast-icon" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Shared Page Content Container */}
      <div className="shared-container">
        {children}
      </div>

      {/* Shared Footer */}
      <footer className="catalog-footer">
        <div className="shared-container catalog-footer-inner">
          <div className="catalog-footer-brand">
            <img src="/src/assets/logo.png" alt="IM Logo" className="catalog-logo-img" style={{ height: '40px', marginBottom: '16px' }} />
            <p>Premium tech customization and protection. Designed with precision, built for aesthetics.</p>
            <div className="catalog-socials">
              <a href="#">𝕏</a>
              <a href="#">ⓘ</a>
              <a href="#">▶</a>
            </div>
          </div>
          <div className="catalog-footer-col">
            <h5>Shop</h5>
            <a href="/skins">All Skins</a>
            <a href="/cases">All Cases</a>
            <a href="/stickers">All Stickers</a>
            <a href="/#customize">Customize</a>
            <a href="/#track">Track Order</a>
          </div>
          <div className="catalog-footer-col">
            <h5>Support</h5>
            <a href="#">Help Center</a>
            <a href="#">Track Order</a>
            <a href="#">Returns</a>
            <a href="#">Installation Guides</a>
            <a href="#">Contact Us</a>
          </div>
          <div className="catalog-footer-col">
            <h5>Company</h5>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
        <div className="shared-container catalog-footer-bottom">
          <span>© 2026 GadgetWrap. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
