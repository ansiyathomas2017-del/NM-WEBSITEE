import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  IoMailOutline, IoLockClosedOutline, IoEyeOutline, IoEyeOffOutline, 
  IoLogoGoogle, IoLogoApple, IoCheckmarkCircle 
} from "react-icons/io5";
import Header from "../../components/Header";
import "./signin.css";

export default function SignIn() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      alert("Please fill in all fields");
      return;
    }
    
    // Simulate active session
    setToastMessage(`Welcome back! Logging in as ${email}...`);
    setTimeout(() => {
      setToastMessage("");
      navigate("/skins"); // redirect to catalog
    }, 2000);
  };

  const handleSocialLogin = (platform) => {
    setToastMessage(`Connecting with ${platform}...`);
    setTimeout(() => {
      setToastMessage("");
      navigate("/skins");
    }, 1500);
  };

  return (
    <div className="si">
      <Header />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="si-toast">
          <IoCheckmarkCircle className="si-toast-icon" />
          <span>{toastMessage}</span>
        </div>
      )}

      <main className="si-container">
        <div className="si-layout-grid">
          {/* Left Column: Marketing Info with Circuit Board Backdrop */}
          <div className="si-marketing-col" style={{ backgroundImage: "linear-gradient(135deg, rgba(12,13,16,0.9) 0%, rgba(12,13,16,0.85) 100%), url('https://i.pinimg.com/736x/e4/38/03/e43803bb1d25510695b5c8b64d970832.jpg')" }}>
            <div className="si-marketing-overlay" />
            <div className="si-marketing-content">
              {/* Logo badge in center */}
              <div className="si-logo-badge">
                <span className="si-badge-n">N</span>
                <span className="si-badge-m">M</span>
              </div>
              
              <h2 className="si-marketing-title">Welcome back to Your Masterpiece.</h2>

              <ul className="si-benefits-list">
                <li className="si-benefit-item">
                  <div className="si-benefit-icon-wrapper">🛡️</div>
                  <div className="si-benefit-text">
                    <strong>Premium Protection</strong>
                    <p>Military-grade drop protection meets sleek, pocket-friendly aesthetics.</p>
                  </div>
                </li>

                <li className="si-benefit-item">
                  <div className="si-benefit-icon-wrapper">🎨</div>
                  <div className="si-benefit-text">
                    <strong>Endless Customization</strong>
                    <p>Transform everyday devices into personalized works of art.</p>
                  </div>
                </li>

                <li className="si-benefit-item">
                  <div className="si-benefit-icon-wrapper">⭐️</div>
                  <div className="si-benefit-text">
                    <strong>Unmatched Quality</strong>
                    <p>Flawless design and premium materials that look and feel amazing.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Form Container */}
          <div className="si-form-col">
            <div className="si-card">
              <div className="si-card-header">
                <h2>Sign in</h2>
                <p>Enter your details to access your account.</p>
              </div>

              <form onSubmit={handleSubmit} className="si-form">
                {/* Email Field */}
                <div className="si-input-group">
                  <label>Email</label>
                  <div className="si-input-wrapper">
                    <IoMailOutline className="si-input-icon" />
                    <input 
                      type="email" 
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div className="si-input-group">
                  <label>Password</label>
                  <div className="si-input-wrapper">
                    <IoLockClosedOutline className="si-input-icon" />
                    <input 
                      type={passwordVisible ? "text" : "password"} 
                      placeholder="· · · · · · · ·"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <button 
                      type="button" 
                      className="si-eye-btn"
                      onClick={() => setPasswordVisible(!passwordVisible)}
                    >
                      {passwordVisible ? <IoEyeOffOutline /> : <IoEyeOutline />}
                    </button>
                  </div>
                </div>

                {/* Remember & Forgot row */}
                <div className="si-form-meta-row">
                  <label className="si-checkbox-label">
                    <input 
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                    />
                    <span>Remember me</span>
                  </label>
                  <a href="#forgot" className="si-forgot-link" onClick={(e) => { e.preventDefault(); alert("Password reset link sent to your email!"); }}>Forgot Password?</a>
                </div>

                {/* Submit button */}
                <button type="submit" className="si-submit-btn">
                  Sign In
                </button>
              </form>

              {/* Divider */}
              <div className="si-divider">
                <span>OR CONTINUE WITH</span>
              </div>

              {/* Social Login buttons */}
              <div className="si-social-grid">
                <button type="button" className="si-social-btn" onClick={() => handleSocialLogin("Google")}>
                  <IoLogoGoogle className="si-social-icon google" />
                  <span>Google</span>
                </button>
                <button type="button" className="si-social-btn" onClick={() => handleSocialLogin("Apple")}>
                  <IoLogoApple className="si-social-icon" />
                  <span>Apple</span>
                </button>
              </div>

              {/* Footer navigation */}
              <div className="si-card-footer">
                <span>Don't have an account? <Link to="/signup" className="si-signup-link">Sign up</Link></span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="si-footer">
        <div className="si-footer-container si-footer-inner">
          <div className="si-footer-brand">
            <img src="/src/assets/logo.png" alt="IM Logo" className="si-logo-img" style={{ height: '40px', marginBottom: '16px' }} />
            <p>Premium tech customization and protection. Designed with precision, built for aesthetics.</p>
            <div className="si-socials">
              <a href="#">𝕏</a>
              <a href="#">ⓘ</a>
              <a href="#">▶</a>
            </div>
          </div>
          <div className="si-footer-col">
            <h5>Shop</h5>
            <Link to="/skins">All Skins</Link>
            <Link to="/cases">All Cases</Link>
            <Link to="/stickers">All Stickers</Link>
            <a href="/#customize">Customize</a>
            <a href="/#track">Track Order</a>
          </div>
          <div className="si-footer-col">
            <h5>Support</h5>
            <a href="#">Help Center</a>
            <a href="#">Track Order</a>
            <a href="#">Returns</a>
            <a href="#">Installation Guides</a>
            <a href="#">Contact Us</a>
          </div>
          <div className="si-footer-col">
            <h5>Company</h5>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
        <div className="si-footer-container si-footer-bottom">
          <span>© 2026 GadgetWrap. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
