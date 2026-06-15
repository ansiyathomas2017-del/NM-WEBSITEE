import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { IoTrashOutline, IoArrowBack, IoLockClosedOutline, IoRefreshOutline, IoArrowForward, IoCartOutline } from "react-icons/io5";
import Header from "../../components/Header";
import { useCart } from "../../context/CartContext";
import { isAuthenticated } from "../../utils/auth";
import "./cart.css";

export default function Cart() {
  const { cartItems, updateQuantity, removeFromCart, cartSubtotal } = useCart();
  const navigate = useNavigate();
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [discount, setDiscount] = useState(0);

  const shippingFee = cartSubtotal >= 4000 || cartSubtotal === 0 ? 0 : 99;
  const finalTotal = cartSubtotal - discount + shippingFee;

  const handleCheckout = () => {
    if (!isAuthenticated()) {
      navigate("/signin?returnTo=%2Fcart-address");
      return;
    }

    navigate("/cart-address");
  };

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === "WELCOME10") {
      setDiscount(Math.round(cartSubtotal * 0.1));
      setPromoApplied(true);
    } else {
      alert("Invalid promo code! Try WELCOME10 for 10% off.");
    }
  };

  const formatPrice = (val) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="crt">
      <Header />

      <main className="crt-container">
        <h1 className="crt-main-title">Your Cart</h1>

        {cartItems.length === 0 ? (
          <div className="crt-empty">
            <div className="crt-empty-icon">
              <IoCartOutline />
            </div>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added any products to your cart yet.</p>
            <Link to="/skins" className="crt-continue-btn">
              Shop Now
            </Link>
          </div>
        ) : (
          <div className="crt-layout">
            {/* Left Column: Cart Items List */}
            <div className="crt-items-col">
              <div className="crt-items-list">
                {cartItems.map((item) => {
                  return (
                    <div className="crt-item-card" key={item.cartKey}>
                      <div className="crt-item-media">
                        <img src={item.product.img} alt={item.product.title} />
                      </div>
                      
                      <div className="crt-item-info">
                        <h3>{item.product.title}</h3>
                        <p className="crt-item-desc">
                          {item.options.type === "skin" && (
                            <>
                              Finish: {item.options.finish || "Matte"} | Model: {item.options.model} | Coverage: {item.options.coverage === "full" ? "Full Wrap (+₹400)" : "Standard"}
                            </>
                          )}
                          {item.options.type === "case" && (
                            <>
                              Type: Protective Case | Model: {item.options.model}
                            </>
                          )}
                          {item.options.type === "sticker" && (
                            <>
                              Pack Size: {item.options.packSize || "Standard"}
                            </>
                          )}
                          {item.options.type === "poster" && (
                            <>
                              Workspace Poster | Type: {item.options.model}
                            </>
                          )}
                        </p>

                        <div className="crt-item-actions">
                          {/* Qty Selector */}
                          <div className="crt-qty-box">
                            <button 
                              onClick={() => updateQuantity(item.cartKey, item.quantity - 1)}
                              className="crt-qty-btn"
                            >
                              −
                            </button>
                            <span className="crt-qty-num">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.cartKey, item.quantity + 1)}
                              className="crt-qty-btn"
                            >
                              +
                            </button>
                          </div>

                          {/* Remove button */}
                          <button 
                            className="crt-remove-btn"
                            onClick={() => removeFromCart(item.cartKey)}
                          >
                            <IoTrashOutline /> Remove
                          </button>
                        </div>
                      </div>

                      <div className="crt-item-price-block">
                        <div className="crt-item-price">
                          {formatPrice(item.price * item.quantity)}
                        </div>
                        {item.quantity > 1 && (
                          <div className="crt-item-unit-price">
                            {formatPrice(item.price)} each
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Continue Shopping button */}
              <Link to="/skins" className="crt-back-shopping-link">
                <IoArrowBack /> Continue Shopping
              </Link>
            </div>

            {/* Right Column: Order Summary Sidebar */}
            <div className="crt-summary-col">
              <div className="crt-summary-card">
                <h2>Order Summary</h2>
                
                <div className="crt-summary-row">
                  <span>Subtotal</span>
                  <strong>{formatPrice(cartSubtotal)}</strong>
                </div>

                {discount > 0 && (
                  <div className="crt-summary-row crt-discount-row">
                    <span>Discount (WELCOME10)</span>
                    <strong>-{formatPrice(discount)}</strong>
                  </div>
                )}

                <div className="crt-summary-row">
                  <span>Estimated Shipping</span>
                  <strong>{shippingFee === 0 ? "FREE" : formatPrice(shippingFee)}</strong>
                </div>

                <div className="crt-summary-row">
                  <span>Tax</span>
                  <span className="crt-tax-detail">Calculated at checkout</span>
                </div>

                <hr className="crt-summary-divider" />

                <div className="crt-summary-row crt-total-row">
                  <span>Total</span>
                  <strong>{formatPrice(finalTotal)}</strong>
                </div>
                
                <span className="crt-inclusive-tax">Includes applicable taxes</span>

                {/* Promo Code box */}
                <form onSubmit={handleApplyPromo} className="crt-promo-form">
                  <input 
                    type="text" 
                    placeholder="Enter promo code"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    disabled={promoApplied}
                    className="crt-promo-input"
                  />
                  <button 
                    type="submit" 
                    disabled={promoApplied || !promoCode}
                    className="crt-promo-btn-apply"
                  >
                    Apply
                  </button>
                </form>
                {promoApplied && (
                  <div className="crt-promo-success">
                    Promo code WELCOME10 applied! (10% off)
                  </div>
                )}

                {/* Checkout Primary Button */}
                <button 
                  onClick={handleCheckout}
                  className="crt-checkout-btn"
                >
                  Proceed to Checkout <IoArrowForward />
                </button>

                {/* Trust guarantees */}
                <div className="crt-summary-trust">
                  <div className="crt-trust-item">
                    <IoLockClosedOutline className="crt-trust-icon" />
                    <span>Secure SSL checkout</span>
                  </div>
                  <div className="crt-trust-item">
                    <IoRefreshOutline className="crt-trust-icon" />
                    <span>30-day return policy</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="crt-footer">
        <div className="crt-footer-container crt-footer-inner">
          <div className="crt-footer-brand">
            <img src="/src/assets/logo.png" alt="IM Logo" className="crt-logo-img" style={{ height: '40px', marginBottom: '16px' }} />
            <p>Premium tech customization and protection. Designed with precision, built for aesthetics.</p>
            <div className="crt-socials">
              <a href="#">𝕏</a>
              <a href="#">ⓘ</a>
              <a href="#">▶</a>
            </div>
          </div>
          <div className="crt-footer-col">
            <h5>Shop</h5>
            <Link to="/skins">All Skins</Link>
            <Link to="/cases">All Cases</Link>
            <Link to="/stickers">All Stickers</Link>
            <a href="/#customize">Customize</a>
            <a href="/#track">Track Order</a>
          </div>
          <div className="crt-footer-col">
            <h5>Support</h5>
            <a href="#">Help Center</a>
            <a href="#">Track Order</a>
            <a href="#">Returns</a>
            <a href="#">Installation Guides</a>
            <a href="#">Contact Us</a>
          </div>
          <div className="crt-footer-col">
            <h5>Company</h5>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
        <div className="crt-footer-container crt-footer-bottom">
          <span>© 2026 GadgetWrap. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
