import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { IoCheckmarkCircleOutline } from "react-icons/io5";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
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

      <Footer />
    </div>
  );
}
