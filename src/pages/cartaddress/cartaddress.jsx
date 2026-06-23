import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { IoArrowBack, IoLocationOutline, IoLockClosedOutline } from "react-icons/io5";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { useCart } from "../../context/CartContext";
import { useAddresses } from "../../context/useAddresses";
import { getProfileDefaults } from "../../utils/profileDefaults";
import { INDIAN_STATES } from "../../utils/indianStates";
import "./cartaddress.css";

const LOCATION_TYPES = ["HOME", "OFFICE", "OTHER"];

const emptyForm = (defaults = {}) => ({
  locationType: "HOME",
  firstName: defaults.firstName || "",
  lastName: defaults.lastName || "",
  buildingNo: "",
  buildingName: "",
  streetLocality: "",
  area: "",
  city: "",
  state: "",
  pincode: "",
  phone: defaults.phone || "",
  isDefault: false,
});

const formFromAddress = (address) => ({
  locationType: address.locationType || "HOME",
  firstName: address.firstName || "",
  lastName: address.lastName || "",
  buildingNo: address.buildingNo || "",
  buildingName: address.buildingName || "",
  streetLocality: address.streetLocality || "",
  area: address.area || "",
  city: address.city || "",
  state: address.state || "",
  pincode: address.pincode || "",
  phone: address.phone || "",
  isDefault: Boolean(address.isDefault),
});

const formatAddressLine = (address) => {
  const parts = [
    [address.buildingNo, address.buildingName].filter(Boolean).join(", "),
    address.streetLocality,
    address.area,
    [address.city, address.state, address.pincode].filter(Boolean).join(", "),
  ].filter(Boolean);

  return parts.join(" · ");
};

const toShippingPayload = (address, email) => ({
  email,
  phone: address.phone,
  firstName: address.firstName,
  lastName: address.lastName,
  buildingNo: address.buildingNo || "",
  buildingName: address.buildingName || "",
  streetLocality: address.streetLocality || "",
  area: address.area || "",
  address: formatAddressLine(address),
  city: address.city,
  state: address.state,
  zip: address.pincode,
  pincode: address.pincode,
  country: "India",
  locationType: address.locationType || "HOME",
});

export default function CartAddress() {
  const { cartItems, cartSubtotal } = useCart();
  const { addresses, addAddress, getDefaultAddress } = useAddresses();
  const navigate = useNavigate();
  const profileDefaults = useMemo(() => getProfileDefaults(), []);
  const defaultAddress = getDefaultAddress();

  const [mode, setMode] = useState(() => (addresses.length > 0 ? "saved" : "new"));
  const [selectedAddressId, setSelectedAddressId] = useState(defaultAddress?.id || addresses[0]?.id || "");
  const [form, setForm] = useState(() => (
    defaultAddress ? formFromAddress(defaultAddress) : emptyForm(profileDefaults)
  ));
  const [formError, setFormError] = useState("");

  const shippingFee = cartSubtotal >= 4000 ? 0 : 99;
  const finalTotal = cartSubtotal + shippingFee;

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setFormError("");
  };

  const openNewAddressForm = () => {
    setMode("new");
    setForm({
      ...emptyForm(profileDefaults),
      isDefault: addresses.length === 0,
    });
    setFormError("");
  };

  const selectSavedAddress = (addressId) => {
    setSelectedAddressId(addressId);
    setMode("saved");
    setFormError("");
  };

  const validateForm = () => {
    const required = [
      ["firstName", "First name"],
      ["lastName", "Last name"],
      ["streetLocality", "Street name & locality"],
      ["area", "Area"],
      ["city", "City"],
      ["state", "State"],
      ["pincode", "Pincode"],
      ["phone", "Phone number"],
    ];

    const missing = required.find(([field]) => !form[field]?.trim());
    if (missing) {
      setFormError(`Please ${missing[0] === "state" ? "select" : "enter"} ${missing[1].toLowerCase()}.`);
      return false;
    }

    return true;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (mode === "saved") {
      const selected = addresses.find((item) => item.id === selectedAddressId);
      if (!selected) {
        setFormError("Please select a shipping address.");
        return;
      }

      sessionStorage.setItem(
        "shipping_address",
        JSON.stringify(toShippingPayload(selected, profileDefaults.email))
      );
      navigate("/payment");
      return;
    }

    if (!validateForm()) return;

    addAddress(form);

    sessionStorage.setItem(
      "shipping_address",
      JSON.stringify(toShippingPayload(form, profileDefaults.email))
    );
    navigate("/payment");
  };

  const formatPrice = (value) => new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

  return (
    <div className="cta-page">
      <Header />

      <main className="cta-container">
        <div className="cta-steps">
          <Link to="/cart" className="cta-step completed">Cart</Link>
          <span className="cta-step-sep">&gt;</span>
          <span className="cta-step active">Shipping Details</span>
          <span className="cta-step-sep">&gt;</span>
          <span className="cta-step pending">Payment</span>
        </div>

        <div className="cta-layout">
          <div className="cta-main-col">
            <section className="addr-panel cta-address-panel">
              <header className="addr-header">
                <IoLocationOutline aria-hidden="true" />
                <h1>SHIPPING ADDRESS</h1>
              </header>
              <div className="addr-divider" />

              <form className="cta-address-form" onSubmit={handleSubmit}>
                {addresses.length > 0 && (
                  <div className="cta-address-mode">
                    <button
                      type="button"
                      className={`cta-mode-btn ${mode === "saved" ? "active" : ""}`}
                      onClick={() => setMode("saved")}
                    >
                      Saved Addresses
                    </button>
                    <button
                      type="button"
                      className={`cta-mode-btn ${mode === "new" ? "active" : ""}`}
                      onClick={openNewAddressForm}
                    >
                      Add New Address
                    </button>
                  </div>
                )}

                {mode === "saved" ? (
                  <div className="cta-saved-section">
                    <ul className="addr-cards cta-saved-cards" aria-label="Select shipping address">
                      {addresses.map((address) => (
                        <li key={address.id}>
                          <button
                            type="button"
                            className={`addr-card cta-select-card ${selectedAddressId === address.id ? "cta-select-card-active" : ""}`}
                            onClick={() => selectSavedAddress(address.id)}
                          >
                            <div className="addr-card-top">
                              <div className="addr-card-tags">
                                <span className="addr-type-tag">{address.locationType}</span>
                                {address.isDefault && <span className="addr-default-tag">Default</span>}
                              </div>
                              <span className="cta-select-indicator" aria-hidden="true" />
                            </div>
                            <strong className="addr-card-name">{address.firstName} {address.lastName}</strong>
                            <p className="addr-card-line">{formatAddressLine(address)}</p>
                            <p className="addr-card-phone">{address.phone}</p>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div className="addr-form cta-inline-form">
                    <h2>NEW ADDRESS</h2>

                    <div className="addr-type-toggle" role="group" aria-label="Location type">
                      {LOCATION_TYPES.map((type) => (
                        <button
                          key={type}
                          type="button"
                          className={form.locationType === type ? "active" : ""}
                          aria-pressed={form.locationType === type}
                          onClick={() => updateField("locationType", type)}
                        >
                          {type}
                        </button>
                      ))}
                    </div>

                    <div className="addr-form-grid">
                      <label className="addr-field">
                        <span>FIRST NAME</span>
                        <input
                          type="text"
                          value={form.firstName}
                          onChange={(event) => updateField("firstName", event.target.value)}
                          autoComplete="given-name"
                        />
                      </label>
                      <label className="addr-field">
                        <span>LAST NAME</span>
                        <input
                          type="text"
                          value={form.lastName}
                          onChange={(event) => updateField("lastName", event.target.value)}
                          autoComplete="family-name"
                        />
                      </label>

                      <label className="addr-field">
                        <span>BUILDING NO.</span>
                        <input
                          type="text"
                          value={form.buildingNo}
                          onChange={(event) => updateField("buildingNo", event.target.value)}
                        />
                      </label>
                      <label className="addr-field">
                        <span>BUILDING NAME</span>
                        <input
                          type="text"
                          value={form.buildingName}
                          onChange={(event) => updateField("buildingName", event.target.value)}
                        />
                      </label>

                      <label className="addr-field addr-field-full">
                        <span>STREET NAME &amp; LOCALITY</span>
                        <input
                          type="text"
                          value={form.streetLocality}
                          onChange={(event) => updateField("streetLocality", event.target.value)}
                          autoComplete="address-line1"
                        />
                      </label>

                      <label className="addr-field addr-field-full">
                        <span>AREA</span>
                        <input
                          type="text"
                          value={form.area}
                          onChange={(event) => updateField("area", event.target.value)}
                          autoComplete="address-line2"
                        />
                      </label>

                      <label className="addr-field addr-field-third">
                        <span>CITY</span>
                        <input
                          type="text"
                          value={form.city}
                          onChange={(event) => updateField("city", event.target.value)}
                          autoComplete="address-level2"
                        />
                      </label>
                      <label className="addr-field addr-field-third">
                        <span>STATE</span>
                        <select
                          value={form.state}
                          onChange={(event) => updateField("state", event.target.value)}
                          autoComplete="address-level1"
                        >
                          <option value="">Select state</option>
                          {INDIAN_STATES.map((stateName) => (
                            <option key={stateName} value={stateName}>
                              {stateName}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="addr-field addr-field-third">
                        <span>PINCODE</span>
                        <input
                          type="text"
                          value={form.pincode}
                          onChange={(event) => updateField("pincode", event.target.value.replace(/\D/g, "").slice(0, 6))}
                          inputMode="numeric"
                          autoComplete="postal-code"
                        />
                      </label>

                      <label className="addr-field addr-field-full">
                        <span>PHONE NUMBER</span>
                        <input
                          type="tel"
                          value={form.phone}
                          onChange={(event) => updateField("phone", event.target.value.replace(/\D/g, "").slice(0, 10))}
                          inputMode="numeric"
                          autoComplete="tel"
                        />
                      </label>
                    </div>

                    <label className="addr-default-check">
                      <input
                        type="checkbox"
                        checked={form.isDefault}
                        onChange={(event) => updateField("isDefault", event.target.checked)}
                      />
                      <span>MAKE THIS MY DEFAULT SHIPPING ADDRESS</span>
                    </label>
                  </div>
                )}

                <div className="cta-shipping-method">
                  <h2>SHIPPING METHOD</h2>
                  <div className="cta-shipping-card active">
                    <div className="cta-shipping-copy">
                      <strong>Standard Shipping</strong>
                      <span>Delivered within 3-5 business days</span>
                    </div>
                    <strong>{shippingFee === 0 ? "FREE" : formatPrice(shippingFee)}</strong>
                  </div>
                </div>

                {formError && <p className="addr-form-error">{formError}</p>}

                <div className="cta-actions">
                  <Link to="/cart" className="cta-return-link">
                    <IoArrowBack /> Return to Cart
                  </Link>
                  <button type="submit" className="addr-save-btn cta-continue-btn">
                    Continue to Payment
                  </button>
                </div>
              </form>
            </section>
          </div>

          <aside className="cta-sidebar-col">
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
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
