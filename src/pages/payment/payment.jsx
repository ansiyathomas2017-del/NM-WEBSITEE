import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { IoArrowBack, IoLockClosedOutline } from "react-icons/io5";
import Header from "../../components/Header";
import { useCart } from "../../context/CartContext";
import "./payment.css";

export default function Payment() {
  const { cartItems, cartSubtotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("card");
  // Card details mock
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");

  const shippingFee = cartSubtotal >= 4000 ? 0 : 99;
  const finalTotal = cartSubtotal + shippingFee;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (paymentMethod === "card" && (!cardNumber || !cardExpiry || !cardCvv)) {
      alert("Please fill in your card details!");
      return;
    }
    // Generate order confirmation details
    const orderId = "GW" + Math.floor(100000 + Math.random() * 900000);
    sessionStorage.setItem("last_order", JSON.stringify({
      orderId,
      total: finalTotal,
      items: cartItems
    }));
    
    clearCart();
    navigate("/confirmation");
  };

  const formatPrice = (val) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="pmt">
      <Header />

      <main className="pmt-container">
        {/* Steps Progress */}
        <div className="pmt-steps">
          <Link to="/cart" className="pmt-step completed">Cart</Link>
          <span className="pmt-step-sep">&gt;</span>
          <Link to="/cart-address" className="pmt-step completed">Shipping Details</Link>
          <span className="pmt-step-sep">&gt;</span>
          <span className="pmt-step active">Payment</span>
        </div>

        <div className="pmt-layout">
          {/* Left Column: Payment Methods Form */}
          <div className="pmt-form-col">
            <h1 className="pmt-title">Select Payment Method</h1>
            <p className="pmt-subtitle">All transactions are secure and encrypted.</p>

            <form onSubmit={handlePlaceOrder} className="pmt-form">
              {/* Payment selection cards */}
              <div className="pmt-methods-list">
                {/* 1. Credit Card */}
                <div 
                  className={`pmt-method-card ${paymentMethod === "card" ? "active" : ""}`}
                  onClick={() => setPaymentMethod("card")}
                >
                  <div className="pmt-method-head">
                    <input 
                      type="radio" 
                      checked={paymentMethod === "card"} 
                      onChange={() => setPaymentMethod("card")} 
                    />
                    <span>Credit / Debit Card</span>
                  </div>
                  {paymentMethod === "card" && (
                    <div className="pmt-method-details" onClick={(e) => e.stopPropagation()}>
                      <div className="pmt-group">
                        <label>Card Number</label>
                        <input 
                          type="text" 
                          placeholder="4111 2222 3333 4444" 
                          maxLength="19"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          required
                        />
                      </div>
                      <div className="pmt-row-2">
                        <div className="pmt-group">
                          <label>Expiry Date</label>
                          <input 
                            type="text" 
                            placeholder="MM / YY" 
                            maxLength="5"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            required
                          />
                        </div>
                        <div className="pmt-group">
                          <label>CVV</label>
                          <input 
                            type="password" 
                            placeholder="•••" 
                            maxLength="3"
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value)}
                            required
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* 2. UPI */}
                <div 
                  className={`pmt-method-card ${paymentMethod === "upi" ? "active" : ""}`}
                  onClick={() => setPaymentMethod("upi")}
                >
                  <div className="pmt-method-head">
                    <input 
                      type="radio" 
                      checked={paymentMethod === "upi"} 
                      onChange={() => setPaymentMethod("upi")} 
                    />
                    <span>UPI (GPay / PhonePe / Paytm)</span>
                  </div>
                  {paymentMethod === "upi" && (
                    <div className="pmt-method-details" onClick={(e) => e.stopPropagation()}>
                      <div className="pmt-group">
                        <label>UPI ID</label>
                        <input type="text" placeholder="alex@okhdfcbank" required />
                      </div>
                    </div>
                  )}
                </div>

                {/* 3. Cash on Delivery */}
                <div 
                  className={`pmt-method-card ${paymentMethod === "cod" ? "active" : ""}`}
                  onClick={() => setPaymentMethod("cod")}
                >
                  <div className="pmt-method-head">
                    <input 
                      type="radio" 
                      checked={paymentMethod === "cod"} 
                      onChange={() => setPaymentMethod("cod")} 
                    />
                    <span>Cash on Delivery (COD)</span>
                  </div>
                  {paymentMethod === "cod" && (
                    <div className="pmt-method-details">
                      <p className="pmt-cod-info">Pay in cash or digital code upon delivery. Extra ₹40 handling charge applies for COD orders.</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Navigation buttons */}
              <div className="pmt-actions">
                <Link to="/cart-address" className="pmt-return-link">
                  <IoArrowBack /> Return to Shipping
                </Link>
                <button type="submit" className="pmt-submit-btn">
                  Place Order ({formatPrice(finalTotal + (paymentMethod === "cod" ? 40 : 0))})
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Order Details Sidebar */}
          <div className="pmt-sidebar-col">
            <div className="pmt-details-card">
              <h2>Order Details</h2>

              <div className="pmt-details-list">
                {cartItems.map((item) => (
                  <div className="pmt-detail-item" key={item.cartKey}>
                    <div className="pmt-detail-media">
                      <img src={item.product.img} alt={item.product.title} />
                    </div>
                    <div className="pmt-detail-info">
                      <h3>{item.product.title}</h3>
                      <span className="pmt-detail-qty">Qty: {item.quantity}</span>
                    </div>
                    <strong className="pmt-detail-price">
                      {formatPrice(item.price * item.quantity)}
                    </strong>
                  </div>
                ))}
              </div>

              <hr className="pmt-details-divider" />

              <div className="pmt-summary-row">
                <span>Subtotal</span>
                <strong>{formatPrice(cartSubtotal)}</strong>
              </div>

              <div className="pmt-summary-row">
                <span>Shipping</span>
                <strong>{shippingFee === 0 ? "FREE" : formatPrice(shippingFee)}</strong>
              </div>

              {paymentMethod === "cod" && (
                <div className="pmt-summary-row">
                  <span>COD Handling Fee</span>
                  <strong>{formatPrice(40)}</strong>
                </div>
              )}

              <hr className="pmt-details-divider" />

              <div className="pmt-summary-row pmt-total-row">
                <span>Total</span>
                <strong>{formatPrice(finalTotal + (paymentMethod === "cod" ? 40 : 0))}</strong>
              </div>

              <div className="pmt-details-trust">
                <IoLockClosedOutline className="pmt-trust-icon" />
                <div className="pmt-trust-text">
                  <strong>Secure SSL Payments</strong>
                  <span>Your credit card details are never stored on our servers.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="pmt-footer">
        <div className="pmt-footer-container pmt-footer-inner">
          <div className="pmt-footer-brand">
            <img src="/src/assets/logo.png" alt="IM Logo" className="pmt-logo-img" style={{ height: '40px', marginBottom: '16px' }} />
            <p>Premium tech customization and protection. Designed with precision, built for aesthetics.</p>
            <div className="pmt-socials">
              <a href="#">𝕏</a>
              <a href="#">ⓘ</a>
              <a href="#">▶</a>
            </div>
          </div>
          <div className="pmt-footer-col">
            <h5>Shop</h5>
            <Link to="/skins">All Skins</Link>
            <Link to="/cases">All Cases</Link>
            <Link to="/stickers">All Stickers</Link>
            <a href="/#customize">Customize</a>
            <a href="/#track">Track Order</a>
          </div>
          <div className="pmt-footer-col">
            <h5>Support</h5>
            <a href="#">Help Center</a>
            <a href="#">Track Order</a>
            <a href="#">Returns</a>
            <a href="#">Installation Guides</a>
            <a href="#">Contact Us</a>
          </div>
          <div className="pmt-footer-col">
            <h5>Company</h5>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
        <div className="pmt-footer-container pmt-footer-bottom">
          <span>© 2026 GadgetWrap. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
