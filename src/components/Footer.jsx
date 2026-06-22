import { Link } from "react-router-dom";
import { IoLogoInstagram, IoLogoTwitter, IoLogoYoutube } from "react-icons/io5";
import logo from "../assets/logo.png";
import "./Footer.css";

export default function Footer({ variant = "dark" }) {
  return (
    <footer className={`hp-footer ${variant === "light" ? "hp-footer-light" : ""}`}>
      <div className="hp-container hp-footer-inner">
        <div className="hp-footer-brand">
          <Link to="/" className="hp-footer-logo" aria-label="HorizontalB home">
            <img src={logo} alt="HorizontalB" />
          </Link>
          <p>Premium tech customization and protection.<br />Designed with precision, built for aesthetics.</p>
          <div className="hp-socials">
            <a href="#" aria-label="Twitter"><IoLogoTwitter /></a>
            <a href="#" aria-label="Instagram"><IoLogoInstagram /></a>
            <a href="#" aria-label="YouTube"><IoLogoYoutube /></a>
          </div>
        </div>
        <div className="hp-footer-col">
          <h5>Shop</h5>
          <Link to="/skins">All Skins</Link>
          <Link to="/cases">All Cases</Link>
          <Link to="/screenprotectors">Screen Protectors</Link>
          <Link to="/accessories">Accessories</Link>
          <a href="#">Gift Cards</a>
        </div>
        <div className="hp-footer-col">
          <h5>Support</h5>
          <a href="#">Help Center</a>
          <Link to="/#track">Track Order</Link>
          <a href="#">Returns</a>
          <a href="#">Installation Guides</a>
          <a href="#">Contact Us</a>
        </div>
        <div className="hp-footer-col">
          <h5>Company</h5>
          <Link to="/about">About Us</Link>
          <Link to="/careers">Careers</Link>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms-of-service">Terms of Service</Link>
        </div>
      </div>
      <div className="hp-container hp-footer-bottom">
        <span>© 2026 GadgetWrap. All rights reserved.</span>
      </div>
    </footer>
  );
}
