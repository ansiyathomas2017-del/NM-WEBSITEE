import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { IoArrowBack, IoLockClosedOutline } from "react-icons/io5";
import Header from "../../components/Header";
import { useCart } from "../../context/CartContext";
import "./cartaddress.css";

export default function CartAddress() {
  const { cartItems, cartSubtotal } = useCart();
  const navigate = useNavigate();

  // Address fields state
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zip, setZip] = useState("");
  const [country, setCountry] = useState("India");

  const shippingFee = cartSubtotal >= 4000 ? 0 : 99;
  const finalTotal = cartSubtotal + shippingFee;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !phone || !firstName || !lastName || !address || !city || !state || !zip) {
      alert("Please fill in all required fields!");
      return;
    }
    // Save address info mock or push to sessionStorage
    sessionStorage.setItem("shipping_address", JSON.stringify({
      email, phone, firstName, lastName, address, city, state, zip, country
    }));
    navigate("/payment");
  };

  const formatPrice = (val) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="cta">
      <Header />

      <main className="cta-container">
        {/* Checkout Steps Progress Indicator */}
        <div className="cta-steps">
          <Link to="/cart" className="cta-step completed">Cart</Link>
          <span className="cta-step-sep">&gt;</span>
          <span className="cta-step active">Shipping Details</span>
          <span className="cta-step-sep">&gt;</span>
          <span className="cta-step pending">Payment</span>
        </div>

        <div className="cta-layout">
          {/* Left Column: Form Fields */}
          <div className="cta-form-col">
            <h1 className="cta-title">Shipping Address</h1>
            <p className="cta-subtitle">Please enter your shipping address and contact info to proceed.</p>

            <form onSubmit={handleSubmit} className="cta-form">
              {/* 1. Contact Information */}
              <div className="cta-section">
                <h2>1. Contact Information</h2>
                <div className="cta-row-2">
                  <div className="cta-group">
                    <label>Email Address <span className="cta-req">*</span></label>
                    <input 
                      type="email" 
                      placeholder="alex@example.com" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="cta-group">
                    <label>Phone Number <span className="cta-req">*</span></label>
                    <input 
                      type="tel" 
                      placeholder="+91 99999 99999" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* 2. Shipping Address */}
              <div className="cta-section">
                <h2>2. Shipping Address</h2>
                <div className="cta-row-2">
                  <div className="cta-group">
                    <label>First Name <span className="cta-req">*</span></label>
                    <input 
                      type="text" 
                      placeholder="Alex" 
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="cta-group">
                    <label>Last Name <span className="cta-req">*</span></label>
                    <input 
                      type="text" 
                      placeholder="Morgan" 
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="cta-group">
                  <label>Street Address <span className="cta-req">*</span></label>
                  <input 
                    type="text" 
                    placeholder="123 Cyberpunk Blvd, Apt 4B" 
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                  />
                </div>

                <div className="cta-row-3">
                  <div className="cta-group">
                    <label>City <span className="cta-req">*</span></label>
                    <input 
                      type="text" 
                      placeholder="Neo City" 
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      required
                    />
                  </div>
                  <div className="cta-group">
                    <label>State / Province <span className="cta-req">*</span></label>
                    <input 
                      type="text" 
                      placeholder="California" 
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      required
                    />
                  </div>
                  <div className="cta-group">
                    <label>ZIP / Postal Code <span className="cta-req">*</span></label>
                    <input 
                      type="text" 
                      placeholder="90210" 
                      value={zip}
                      onChange={(e) => setZip(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="cta-group">
                  <label>Country <span className="cta-req">*</span></label>
                  <select 
                    value={country} 
                    onChange={(e) => setCountry(e.target.value)}
                    className="cta-select"
                  >
                    <option value="India">India</option>
                    <option value="United States">United States</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Canada">Canada</option>
                    <option value="Australia">Australia</option>
                  </select>
                </div>
              </div>

              {/* 3. Shipping Method */}
              <div className="cta-section">
                <h2>3. Shipping Method</h2>
                <div className="cta-shipping-card active">
                  <div className="cta-shipping-radio">
                    <input type="radio" checked readOnly />
                    <div className="cta-shipping-info">
                      <strong>Standard Shipping</strong>
                      <span>Delivered within 3-5 business days</span>
                    </div>
                  </div>
                  <strong className="cta-shipping-price">
                    {shippingFee === 0 ? "FREE" : formatPrice(shippingFee)}
                  </strong>
                </div>
              </div>

              {/* Bottom Navigation Actions */}
              <div className="cta-actions">
                <Link to="/cart" className="cta-return-link">
                  <IoArrowBack /> Return to Cart
                </Link>
                <button type="submit" className="cta-submit-btn">
                  Continue to Payment
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Order Details Sidebar */}
          <div className="cta-sidebar-col">
            <div className="cta-details-card">
              <h2>Order Details</h2>

              <div className="cta-details-list">
                {cartItems.map((item) => (
                  <div className="cta-detail-item" key={item.cartKey}>
                    <div className="cta-detail-media">
                      <img src={item.product.img} alt={item.product.title} />
                    </div>
                    <div className="cta-detail-info">
                      <h3>{item.product.title}</h3>
                      <span className="cta-detail-qty">Qty: {item.quantity}</span>
                    </div>
                    <strong className="cta-detail-price">
                      {formatPrice(item.price * item.quantity)}
                    </strong>
                  </div>
                ))}
              </div>

              <hr className="cta-details-divider" />

              <div className="cta-summary-row">
                <span>Subtotal</span>
                <strong>{formatPrice(cartSubtotal)}</strong>
              </div>

              <div className="cta-summary-row">
                <span>Shipping</span>
                <strong>{shippingFee === 0 ? "FREE" : formatPrice(shippingFee)}</strong>
              </div>

              <hr className="cta-details-divider" />

              <div className="cta-summary-row cta-total-row">
                <span>Total</span>
                <strong>{formatPrice(finalTotal)}</strong>
              </div>

              <div className="cta-details-trust">
                <IoLockClosedOutline className="cta-trust-icon" />
                <div className="cta-trust-text">
                  <strong>Secure SSL Payments</strong>
                  <span>Your payment information is fully encrypted and safe.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="cta-footer">
        <div className="cta-footer-container cta-footer-inner">
          <div className="cta-footer-brand">
            <img src="/src/assets/logo.png" alt="IM Logo" className="cta-logo-img" style={{ height: '40px', marginBottom: '16px' }} />
            <p>Premium tech customization and protection. Designed with precision, built for aesthetics.</p>
            <div className="cta-socials">
              <a href="#">𝕏</a>
              <a href="#">ⓘ</a>
              <a href="#">▶</a>
            </div>
          </div>
          <div className="cta-footer-col">
            <h5>Shop</h5>
            <Link to="/skins">All Skins</Link>
            <Link to="/cases">All Cases</Link>
            <Link to="/stickers">All Stickers</Link>
            <a href="/#customize">Customize</a>
            <a href="/#track">Track Order</a>
          </div>
          <div className="cta-footer-col">
            <h5>Support</h5>
            <a href="#">Help Center</a>
            <a href="#">Track Order</a>
            <a href="#">Returns</a>
            <a href="#">Installation Guides</a>
            <a href="#">Contact Us</a>
          </div>
          <div className="cta-footer-col">
            <h5>Company</h5>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
        <div className="cta-footer-container cta-footer-bottom">
          <span>© 2026 GadgetWrap. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
