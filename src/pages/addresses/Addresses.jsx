import { useMemo, useState } from "react";
import { IoLocationOutline, IoPencilOutline, IoTrashOutline } from "react-icons/io5";
import AccountLayout from "../../components/account/AccountLayout";
import { useAddresses } from "../../context/useAddresses";
import { getProfileDefaults } from "../../utils/profileDefaults";
import { INDIAN_STATES } from "../../utils/indianStates";
import "./addresses.css";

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

const formatAddressLine = (address) => {
  const parts = [
    [address.buildingNo, address.buildingName].filter(Boolean).join(", "),
    address.streetLocality,
    address.area,
    [address.city, address.state, address.pincode].filter(Boolean).join(", "),
  ].filter(Boolean);

  return parts.join(" · ");
};

export default function Addresses() {
  const { addresses, addAddress, updateAddress, deleteAddress, setDefaultAddress } = useAddresses();
  const profileDefaults = useMemo(() => getProfileDefaults(), []);

  const [view, setView] = useState("list");
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(() => emptyForm(profileDefaults));
  const [formError, setFormError] = useState("");

  const openCreateForm = () => {
    setEditingId(null);
    setForm({
      ...emptyForm(profileDefaults),
      isDefault: addresses.length === 0,
    });
    setFormError("");
    setView("form");
  };

  const openEditForm = (address) => {
    setEditingId(address.id);
    setForm({
      locationType: address.locationType,
      firstName: address.firstName,
      lastName: address.lastName,
      buildingNo: address.buildingNo,
      buildingName: address.buildingName,
      streetLocality: address.streetLocality,
      area: address.area,
      city: address.city,
      state: address.state,
      pincode: address.pincode,
      phone: address.phone,
      isDefault: address.isDefault,
    });
    setFormError("");
    setView("form");
  };

  const closeForm = () => {
    setView("list");
    setEditingId(null);
    setFormError("");
  };

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setFormError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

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
      return;
    }

    if (editingId) {
      updateAddress(editingId, form);
    } else {
      addAddress(form);
    }

    closeForm();
  };

  const handleDelete = (address) => {
    const confirmed = window.confirm(`Remove ${address.locationType} address for ${address.firstName} ${address.lastName}?`);
    if (!confirmed) return;
    deleteAddress(address.id);
  };

  return (
    <AccountLayout activeNav="addresses">
      <section className="addr-panel">
        <header className="addr-header">
          <IoLocationOutline aria-hidden="true" />
          <h1>ADDRESSES</h1>
        </header>
        <div className="addr-divider" />

        {view === "list" ? (
          <div className="addr-list-view">
            {addresses.length === 0 ? (
              <div className="addr-empty" aria-live="polite">
                <p>No saved addresses yet.</p>
              </div>
            ) : (
              <ul className="addr-cards" aria-label="Saved addresses">
                {addresses.map((address) => (
                  <li className="addr-card" key={address.id}>
                    <div className="addr-card-top">
                      <div className="addr-card-tags">
                        <span className="addr-type-tag">{address.locationType}</span>
                        {address.isDefault && <span className="addr-default-tag">Default</span>}
                      </div>
                      <div className="addr-card-actions">
                        <button type="button" onClick={() => openEditForm(address)} aria-label="Edit address">
                          <IoPencilOutline />
                        </button>
                        <button type="button" onClick={() => handleDelete(address)} aria-label="Delete address">
                          <IoTrashOutline />
                        </button>
                      </div>
                    </div>
                    <strong className="addr-card-name">{address.firstName} {address.lastName}</strong>
                    <p className="addr-card-line">{formatAddressLine(address)}</p>
                    <p className="addr-card-phone">{address.phone}</p>
                    {!address.isDefault && (
                      <button type="button" className="addr-set-default" onClick={() => setDefaultAddress(address.id)}>
                        Set as default
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            )}

            <div className="addr-list-footer">
              <button type="button" className="addr-add-btn" onClick={openCreateForm}>
                + ADD NEW
              </button>
            </div>
          </div>
        ) : (
          <form className="addr-form" onSubmit={handleSubmit}>
            <h2>{editingId ? "EDIT ADDRESS" : "NEW ADDRESS"}</h2>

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
                  required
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

            {formError && <p className="addr-form-error">{formError}</p>}

            <div className="addr-form-actions">
              <button type="button" className="addr-cancel-btn" onClick={closeForm}>
                Cancel
              </button>
              <button type="submit" className="addr-save-btn">
                Save Address
              </button>
            </div>
          </form>
        )}
      </section>
    </AccountLayout>
  );
}
