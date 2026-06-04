import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { IoCheckmarkCircleOutline } from "react-icons/io5";
import Header from "../../components/Header";
import "./confirmation.css";

export default function Confirmation() {
  const [orderDetails, setOrderDetails] = useState(null);

  useEffect(() => {
    const saved = sessionStorage.getItem("last_order");
    if (saved) {
      setOrderDetails(JSON.parse(saved));
    }
  }, []);

  const formatPrice = (val) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="cfm">
      <Header />

      <main className="cfm-container">
        <div className="cfm-card">
          <IoCheckmarkCircleOutline className="cfm-success-icon" />
          <h1 className="cfm-title">Order Placed Successfully!</h1>
          <p className="cfm-subtitle">
            Thank you for shopping with us. Your order has been placed and is currently being processed.
          </p>

          {orderDetails ? (
            <div className="cfm-details">
              <div className="cfm-detail-row">
                <span>Order Number:</span>
                <strong>{orderDetails.orderId}</strong>
              </div>
              <div className="cfm-detail-row">
                <span>Total Amount paid:</span>
                <strong>{formatPrice(orderDetails.total)}</strong>
              </div>

              <div className="cfm-items-summary">
                <h3>Items in your order:</h3>
                <div className="cfm-items-list">
                  {orderDetails.items.map((item) => (
                    <div className="cfm-item-row" key={item.cartKey}>
                      <div className="cfm-item-media">
                        <img src={item.product.img} alt={item.product.title} />
                      </div>
                      <div className="cfm-item-info">
                        <strong>{item.product.title}</strong>
                        <span>
                          Qty: {item.quantity} | {item.options.brand} {item.options.model}
                        </span>
                      </div>
                      <span className="cfm-item-price">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="cfm-details">
              <p>Loading your order details...</p>
            </div>
          )}

          <div className="cfm-actions">
            <Link to="/skins" className="cfm-continue-btn">
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="cfm-footer">
        <div className="cfm-footer-container cfm-footer-inner">
          <div className="cfm-footer-brand">
            <img src="/src/assets/logo.png" alt="IM Logo" className="cfm-logo-img" style={{ height: '40px', marginBottom: '16px' }} />
            <p>Premium tech customization and protection. Designed with precision, built for aesthetics.</p>
            <div className="cfm-socials">
              <a href="#">𝕏</a>
              <a href="#">ⓘ</a>
              <a href="#">▶</a>
            </div>
          </div>
          <div className="cfm-footer-col">
            <h5>Shop</h5>
            <Link to="/skins">All Skins</Link>
            <Link to="/cases">All Cases</Link>
            <Link to="/stickers">All Stickers</Link>
            <a href="/#customize">Customize</a>
            <a href="/#track">Track Order</a>
          </div>
          <div className="cfm-footer-col">
            <h5>Support</h5>
            <a href="#">Help Center</a>
            <a href="#">Track Order</a>
            <a href="#">Returns</a>
            <a href="#">Installation Guides</a>
            <a href="#">Contact Us</a>
          </div>
          <div className="cfm-footer-col">
            <h5>Company</h5>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
        <div className="cfm-footer-container cfm-footer-bottom">
          <span>© 2026 GadgetWrap. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
