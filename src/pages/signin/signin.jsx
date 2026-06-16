import { useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  IoArrowBack,
  IoCallOutline,
  IoCheckmarkCircle,
  IoMailOutline,
  IoPersonOutline,
  IoShieldCheckmarkOutline,
  IoStarOutline,
  IoColorPaletteOutline,
} from "react-icons/io5";
import Header from "../../components/Header";
import { useCart } from "../../context/CartContext";
import logo from "../../assets/logo.png";
import Footer from "../../components/Footer";
import "./signin.css";

const stepCopy = {
  1: { title: "Sign in", text: "Enter your mobile number or email to continue." },
  2: { title: "Verify OTP", text: "Enter the 6-digit code sent to you." },
  3: { title: "Enter your name", text: "Tell us what we should call you." },
};

export default function SignIn() {
  const navigate = useNavigate();
  const location = useLocation();
  const { addToCart } = useCart();
  const [step, setStep] = useState(1);
  const [identifier, setIdentifier] = useState("");
  const [otp, setOtp] = useState(Array(6).fill(""));
  const [name, setName] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [toastMessage, setToastMessage] = useState("");
  const otpRefs = useRef([]);

  const showToast = (message) => {
    setToastMessage(message);
    window.setTimeout(() => setToastMessage(""), 3000);
  };

  const handleIdentifierChange = (event) => {
    const value = event.target.value;
    const isPhoneInput = /^[\d\s+-]*$/.test(value);

    setIdentifier(isPhoneInput ? value.replace(/\D/g, "").slice(0, 10) : value);
    setErrorMessage("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (step === 1) {
      const value = identifier.trim();
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      const isMobile = /^\d{10}$/.test(value);

      if (!isEmail && !isMobile) {
        setErrorMessage("Enter a valid email address or mobile number.");
        return;
      }

      setErrorMessage("");
      setStep(2);
      showToast("OTP sent. Use 123456 for this demo.");
      return;
    }

    if (step === 2) {
      if (otp.join("") !== "123456") {
        setErrorMessage("Enter the valid 6-digit OTP. Demo OTP is 123456.");
        return;
      }

      setErrorMessage("");
      setStep(3);
      return;
    }

    if (name.trim().length < 2) {
      setErrorMessage("Please enter your name.");
      return;
    }

    localStorage.setItem("gadget_wrap_user", JSON.stringify({
      name: name.trim(),
      identifier: identifier.trim(),
    }));
    localStorage.setItem("gadget_wrap_auth", "true");

    const pendingCart = sessionStorage.getItem("gadget_wrap_pending_cart");
    const requestedPath = new URLSearchParams(location.search).get("returnTo");
    const safeRequestedPath = requestedPath?.startsWith("/") && !requestedPath.startsWith("//") ? requestedPath : "";
    const returnPath = pendingCart
      ? "/cart"
      : safeRequestedPath || sessionStorage.getItem("gadget_wrap_login_return") || "/skins";

    if (pendingCart) {
      try {
        const { product, quantity, options } = JSON.parse(pendingCart);
        addToCart(product, quantity, options);
      } catch (error) {
        console.error("Unable to restore pending cart item:", error);
      }
    }

    sessionStorage.removeItem("gadget_wrap_pending_cart");
    sessionStorage.removeItem("gadget_wrap_login_return");
    showToast(`Welcome, ${name.trim()}!`);
    window.setTimeout(() => navigate(returnPath), 1000);
  };

  const handleBack = () => {
    setErrorMessage("");
    setStep((current) => Math.max(1, current - 1));
  };

  const resendOtp = () => {
    setOtp(Array(6).fill(""));
    setErrorMessage("");
    showToast("New OTP sent. Use 123456 for this demo.");
  };

  const handleOtpChange = (index, value) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    setOtp((current) => current.map((item, itemIndex) => itemIndex === index ? digit : item));
    setErrorMessage("");
    if (digit && index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (index, event) => {
    if (event.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
    if (event.key === "ArrowLeft" && index > 0) otpRefs.current[index - 1]?.focus();
    if (event.key === "ArrowRight" && index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handleOtpPaste = (event) => {
    event.preventDefault();
    const pasted = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    setOtp(Array.from({ length: 6 }, (_, index) => pasted[index] || ""));
    setErrorMessage("");
    otpRefs.current[Math.min(pasted.length, 6) - 1]?.focus();
  };

  return (
    <div className="si">
      <Header />

      {toastMessage && (
        <div className="si-toast">
          <IoCheckmarkCircle className="si-toast-icon" />
          <span>{toastMessage}</span>
        </div>
      )}

      <main className="si-container">
        <div className="si-layout-grid">
          <div
            className="si-marketing-col"
          >
            <div className="si-brand-glow si-brand-glow-one" />
            <div className="si-brand-glow si-brand-glow-two" />
            <div className="si-marketing-content">
              <img src={logo} alt="HorizontalB" className="si-original-logo" />
              <h2 className="si-marketing-title">Welcome back to<br />Your Masterpiece.</h2>
              <ul className="si-benefits-list">
                <li className="si-benefit-item">
                  <div className="si-benefit-icon-wrapper"><IoShieldCheckmarkOutline /></div>
                  <div className="si-benefit-text"><strong>Premium Protection</strong><p>Military-grade drop protection meets sleek, pocket-friendly aesthetics.</p></div>
                </li>
                <li className="si-benefit-item">
                  <div className="si-benefit-icon-wrapper"><IoColorPaletteOutline /></div>
                  <div className="si-benefit-text"><strong>Endless Customization</strong><p>Transform everyday devices into personalized works of art.</p></div>
                </li>
                <li className="si-benefit-item">
                  <div className="si-benefit-icon-wrapper"><IoStarOutline /></div>
                  <div className="si-benefit-text"><strong>Unmatched Quality</strong><p>Flawless design and premium materials that look and feel amazing.</p></div>
                </li>
              </ul>
            </div>
          </div>

          <div className="si-form-col">
            <div className="si-card">
              <div className="si-mobile-brand">
                <img src={logo} alt="HorizontalB" />
                <span>HorizontalB</span>
              </div>
              <div className="si-card-header">
                {step > 1 && <button type="button" className="si-back-btn" onClick={handleBack}><IoArrowBack /> Back</button>}
                <div className="si-progress" aria-label={`Step ${step} of 3`}>
                  {[1, 2, 3].map((item) => <span key={item} className={item <= step ? "active" : ""} />)}
                </div>
                <span className="si-step-label">Step {step} of 3</span>
                <h2>{stepCopy[step].title}</h2>
                <p>{step === 2 ? `Code sent to ${identifier}.` : stepCopy[step].text}</p>
              </div>

              <form onSubmit={handleSubmit} className="si-form">
                {step === 1 && (
                  <div className="si-input-group">
                    <label>Mobile number or email</label>
                    <div className="si-input-wrapper">
                      {identifier.includes("@") ? <IoMailOutline className="si-input-icon" /> : <IoCallOutline className="si-input-icon" />}
                      <input type="text" inputMode="email" placeholder="Email or 10-digit mobile number" value={identifier} onChange={handleIdentifierChange} autoFocus />
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="si-input-group">
                    <label>One-time password</label>
                    <div className="si-otp-boxes" onPaste={handleOtpPaste}>
                      {Array.from({ length: 6 }, (_, index) => (
                        <input
                          key={index}
                          ref={(element) => { otpRefs.current[index] = element; }}
                          type="text"
                          inputMode="numeric"
                          autoComplete={index === 0 ? "one-time-code" : "off"}
                          maxLength="1"
                          value={otp[index] || ""}
                          aria-label={`OTP digit ${index + 1}`}
                          onChange={(event) => handleOtpChange(index, event.target.value)}
                          onKeyDown={(event) => handleOtpKeyDown(index, event)}
                          autoFocus={index === 0}
                        />
                      ))}
                    </div>
                    <button type="button" className="si-resend-btn" onClick={resendOtp}>Resend OTP</button>
                  </div>
                )}

                {step === 3 && (
                  <div className="si-input-group">
                    <label>Full name</label>
                    <div className="si-input-wrapper">
                      <IoPersonOutline className="si-input-icon" />
                      <input type="text" autoComplete="name" placeholder="Enter your name" value={name} onChange={(event) => { setName(event.target.value); setErrorMessage(""); }} autoFocus />
                    </div>
                  </div>
                )}

                {errorMessage && <p className="si-error" role="alert">{errorMessage}</p>}
                <button type="submit" className="si-submit-btn">{step === 1 ? "Continue" : step === 2 ? "Verify OTP" : "Complete login"}</button>
              </form>

              <p className="si-terms">By continuing, you agree to our Terms of Service and Privacy Policy.</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
