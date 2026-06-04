import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  IoMailOutline, IoLockClosedOutline, IoEyeOutline, 
  IoEyeOffOutline, IoLogoGoogle, IoPersonOutline, 
  IoLocationOutline, IoCheckmarkCircle 
} from "react-icons/io5";
import Header from "../../components/Header";
import "./signup.css";

// Collage assets matching categories
const collageCase = "https://i.pinimg.com/1200x/47/3a/22/473a2298390f4c994104b5ead6835885.jpg";
const collageSkin = "https://i.pinimg.com/736x/1a/47/38/1a4738d7e2ed83f98e823bf22b7a2503.jpg";
const collageSticker = "https://i.pinimg.com/736x/52/a7/d1/52a7d1e1087494851f0b1e9ddc60d5d1.jpg";

export default function SignUp() {
  const navigate = useNavigate();
  
  // Form states
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("CA");
  const [zip, setZip] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!firstName || !lastName || !email || !password || !address || !city || !zip) {
      alert("Please fill in all fields");
      return;
    }
    if (!agreeTerms) {
      alert("Please agree to the Terms of Service & Privacy Policy");
      return;
    }
    
    setToastMessage(`Account created successfully! Welcome, ${firstName}!`);
    setTimeout(() => {
      setToastMessage("");
      navigate("/signin"); // navigate to signin page to log in
    }, 2500);
  };

  const handleSocialSignUp = (platform) => {
    setToastMessage(`Registering with ${platform}...`);
    setTimeout(() => {
      setToastMessage("");
      navigate("/skins");
    }, 1500);
  };

  return (
    <div className="su">
      <Header />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="su-toast">
          <IoCheckmarkCircle className="su-toast-icon" />
          <span>{toastMessage}</span>
        </div>
      )}

      <main className="su-container">
        <div className="su-layout-grid">
          {/* Left Column: Product Category Collage with Dark Backdrop */}
          <div className="su-collage-col" style={{ backgroundImage: "linear-gradient(135deg, rgba(12,13,16,0.92) 0%, rgba(12,13,16,0.85) 100%), url('https://i.pinimg.com/736x/e4/38/03/e43803bb1d25510695b5c8b64d970832.jpg')" }}>
            <div className="su-collage-overlay" />
            <div className="su-collage-content">
              {/* Logo badge */}
              <div className="su-logo-badge">
                <span className="su-badge-n">N</span>
                <span className="su-badge-m">M</span>
              </div>

              <h2 className="su-collage-title">Welcome to<br />NM Store</h2>
              
              {/* Overlapping grid collage matching Figma mockup */}
              <div className="su-collage-grid">
                {/* Cases Card */}
                <div className="su-collage-card card-cases">
                  <img src={collageCase} alt="Cases protective gear" />
                  <div className="su-card-overlay">
                    <strong>Cases</strong>
                    <span>Drop Protection</span>
                  </div>
                </div>

                {/* 3M Skins Card */}
                <div className="su-collage-card card-skins">
                  <span className="su-custom-badge">CUSTOM</span>
                  <img src={collageSkin} alt="3M precision wrap" />
                  <div className="su-card-overlay">
                    <strong>3M Skins</strong>
                    <span>Flawless Fit</span>
                  </div>
                </div>

                {/* Stickers Card */}
                <div className="su-collage-card card-stickers">
                  <img src={collageSticker} alt="Sticker pack" />
                  <div className="su-card-overlay">
                    <strong>Stickers</strong>
                    <span>Die-cut Vinyl</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form Container */}
          <div className="su-form-col">
            <div className="su-card">
              <div className="su-card-header">
                <h2>Create an account</h2>
                <p>Join us to start customizing and order your devices.</p>
              </div>

              <form onSubmit={handleSubmit} className="su-form">
                {/* First Name & Last Name row */}
                <div className="su-form-row-2">
                  <div className="su-input-group">
                    <label>First Name</label>
                    <div className="su-input-wrapper">
                      <IoPersonOutline className="su-input-icon" />
                      <input 
                        type="text" 
                        placeholder="John"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="su-input-group">
                    <label>Last Name</label>
                    <div className="su-input-wrapper no-icon">
                      <input 
                        type="text" 
                        placeholder="Doe"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Email Field */}
                <div className="su-input-group">
                  <label>Email</label>
                  <div className="su-input-wrapper">
                    <IoMailOutline className="su-input-icon" />
                    <input 
                      type="email" 
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Shipping Address */}
                <div className="su-input-group">
                  <label>Shipping Address</label>
                  <div className="su-input-wrapper">
                    <IoLocationOutline className="su-input-icon" />
                    <input 
                      type="text" 
                      placeholder="123 Maker Street, Apt 4B"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* City & State & Zip row */}
                <div className="su-form-row-3">
                  <div className="su-input-group">
                    <label>District / City</label>
                    <div className="su-input-wrapper no-icon">
                      <input 
                        type="text" 
                        placeholder="Downtown"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="su-input-group">
                    <label>State</label>
                    <div className="su-select-wrapper">
                      <select 
                        value={state} 
                        onChange={(e) => setState(e.target.value)}
                        className="su-select"
                      >
                        <option value="CA">CA</option>
                        <option value="NY">NY</option>
                        <option value="TX">TX</option>
                        <option value="WA">WA</option>
                        <option value="DL">DL</option>
                        <option value="KA">KA</option>
                        <option value="MH">MH</option>
                      </select>
                    </div>
                  </div>

                  <div className="su-input-group">
                    <label>Zip Code</label>
                    <div className="su-input-wrapper no-icon">
                      <input 
                        type="text" 
                        placeholder="90001"
                        value={zip}
                        onChange={(e) => setZip(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Password Field */}
                <div className="su-input-group">
                  <label>Password</label>
                  <div className="su-input-wrapper">
                    <IoLockClosedOutline className="su-input-icon" />
                    <input 
                      type={passwordVisible ? "text" : "password"} 
                      placeholder="· · · · · ·"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <button 
                      type="button" 
                      className="su-eye-btn"
                      onClick={() => setPasswordVisible(!passwordVisible)}
                    >
                      {passwordVisible ? <IoEyeOffOutline /> : <IoEyeOutline />}
                    </button>
                  </div>
                </div>

                {/* Terms and conditions checkbox */}
                <div className="su-terms-row">
                  <label className="su-checkbox-label">
                    <input 
                      type="checkbox"
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                    />
                    <span>I agree to the <a href="#terms" className="su-terms-link" onClick={(e) => { e.preventDefault(); alert("Terms of Service window coming soon!"); }}>Terms of Service</a> and <a href="#privacy" className="su-terms-link" onClick={(e) => { e.preventDefault(); alert("Privacy Policy window coming soon!"); }}>Privacy Policy</a></span>
                  </label>
                </div>

                {/* Submit button */}
                <button type="submit" className="su-submit-btn">
                  Create Account
                </button>
              </form>

              {/* Divider */}
              <div className="su-divider">
                <span>OR SIGN UP WITH</span>
              </div>

              {/* Social Login buttons */}
              <div className="su-social-grid">
                <button type="button" className="su-social-btn" onClick={() => handleSocialSignUp("Email")}>
                  <IoMailOutline className="su-social-icon" />
                  <span>Email</span>
                </button>
                <button type="button" className="su-social-btn" onClick={() => handleSocialSignUp("Google")}>
                  <IoLogoGoogle className="su-social-icon google" />
                  <span>Google</span>
                </button>
              </div>

              {/* Footer navigation */}
              <div className="su-card-footer">
                <span>Already have an account? <Link to="/signin" className="su-signin-link">Sign in</Link></span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="su-footer">
        <div className="su-footer-container su-footer-inner">
          <div className="su-footer-brand">
            <img src="/src/assets/logo.png" alt="IM Logo" className="su-logo-img" style={{ height: '40px', marginBottom: '16px' }} />
            <p>Premium tech customization and protection. Designed with precision, built for aesthetics.</p>
            <div className="su-socials">
              <a href="#">𝕏</a>
              <a href="#">ⓘ</a>
              <a href="#">▶</a>
            </div>
          </div>
          <div className="su-footer-col">
            <h5>Shop</h5>
            <Link to="/skins">All Skins</Link>
            <Link to="/cases">All Cases</Link>
            <Link to="/stickers">All Stickers</Link>
            <a href="/#customize">Customize</a>
            <a href="/#track">Track Order</a>
          </div>
          <div className="su-footer-col">
            <h5>Support</h5>
            <a href="#">Help Center</a>
            <a href="#">Track Order</a>
            <a href="#">Returns</a>
            <a href="#">Installation Guides</a>
            <a href="#">Contact Us</a>
          </div>
          <div className="su-footer-col">
            <h5>Company</h5>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
        <div className="su-footer-container su-footer-bottom">
          <span>© 2026 GadgetWrap. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
