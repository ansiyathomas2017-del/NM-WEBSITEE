import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { IoCartOutline, IoCheckmarkCircle, IoCloudUploadOutline } from "react-icons/io5";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { useCart } from "../../context/CartContext";
import { brandModelsMap } from "../../data/deviceModels";
import texturedWavesImg from "../../assets/textured_waves_skin.png";
import "./customize.css";

const deviceOptions = [
  { name: "Mobile", route: "/skins?device=Mobile" },
  { name: "Laptop", route: "/skins?device=Laptop" },
];

const productTypes = ["Skin", "Case"];
const productTypeRoutes = {
  Skin: null,
  Case: "/cases",
};

const finishes = ["Matte", "Gloss", "Carbon Texture", "Transparent", "Embossed"];
const coverages = ["Back only", "Full wrap", "Camera + logo", "Edge to edge"];

export default function Customize() {
  const { addToCart } = useCart();
  const [selectedDevice, setSelectedDevice] = useState(deviceOptions[0]);
  const [productType, setProductType] = useState(productTypes[0]);
  const [brand, setBrand] = useState("Apple");
  const [model, setModel] = useState(brandModelsMap.Apple[1]);
  const [finish, setFinish] = useState(finishes[0]);
  const [coverage, setCoverage] = useState(coverages[1]);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [uploadPreview, setUploadPreview] = useState("");
  const [notes, setNotes] = useState("");
  const [toastMessage, setToastMessage] = useState("");

  const brands = Object.keys(brandModelsMap);
  const designName = uploadedFile ? uploadedFile.name : "Custom upload";
  const previewImage = uploadPreview || texturedWavesImg;

  const startRoute = useMemo(() => {
    const baseRoute = productType === "Skin" ? selectedDevice.route : productTypeRoutes[productType];
    const separator = baseRoute.includes("?") ? "&" : "?";
    return `${baseRoute}${separator}brand=${encodeURIComponent(brand)}&model=${encodeURIComponent(model)}`;
  }, [brand, model, productType, selectedDevice]);

  const handleBrandChange = (nextBrand) => {
    setBrand(nextBrand);
    setModel(brandModelsMap[nextBrand][0]);
  };

  const handleUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadedFile(file);
    const reader = new FileReader();
    reader.onload = () => setUploadPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const handleAddToCart = () => {
    const product = {
      id: `custom-${Date.now()}`,
      title: `Custom ${productType}`,
      price: "₹999",
      img: previewImage,
      tag: "CUSTOM",
    };

    const added = addToCart(product, 1, {
      type: productType.toLowerCase(),
      brand,
      model,
      device: selectedDevice.name,
      finish,
      coverage,
      design: designName,
      notes,
    });

    if (!added) return;
    setToastMessage("Custom design added to cart");
    setTimeout(() => setToastMessage(""), 3000);
  };

  return (
    <div className="cz-page">
      <Header />

      {toastMessage && (
        <div className="cz-toast">
          <IoCheckmarkCircle />
          <span>{toastMessage}</span>
        </div>
      )}

      <main className="cz-shell">
        <nav className="cz-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/skins">Skins</Link>
          <span>/</span>
          <span>Custom Studio</span>
        </nav>

        <section className="cz-simple-hero">
          <h1>Build your custom device look</h1>
        </section>

        <section className="cz-simple-card" aria-label="Customize product">
          <div className="cz-question-grid">
            <label>
              What do you want to customize?
              <select
                value={selectedDevice.name}
                onChange={(event) => setSelectedDevice(deviceOptions.find((device) => device.name === event.target.value))}
              >
                {deviceOptions.map((device) => <option key={device.name}>{device.name}</option>)}
              </select>
            </label>

            <label>
              Which product type?
              <select value={productType} onChange={(event) => setProductType(event.target.value)}>
                {productTypes.map((type) => <option key={type}>{type}</option>)}
              </select>
            </label>

            <label>
              Select brand
              <select value={brand} onChange={(event) => handleBrandChange(event.target.value)}>
                {brands.map((brandName) => <option key={brandName}>{brandName}</option>)}
              </select>
            </label>

            <label>
              Select model
              <select value={model} onChange={(event) => setModel(event.target.value)}>
                {brandModelsMap[brand].map((modelName) => <option key={modelName}>{modelName}</option>)}
              </select>
            </label>

            <label>
              Choose finish
              <select value={finish} onChange={(event) => setFinish(event.target.value)}>
                {finishes.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>

            <label>
              Choose coverage
              <select value={coverage} onChange={(event) => setCoverage(event.target.value)}>
                {coverages.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>

          </div>

          <label className="cz-upload">
            <input type="file" accept="image/*" onChange={handleUpload} />
            <IoCloudUploadOutline />
            <strong>{uploadedFile ? uploadedFile.name : "Upload image"}</strong>
            <small>Optional PNG, JPG, or WEBP file</small>
          </label>

          <label className="cz-notes">
            Extra instructions
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Logo placement, text, color notes, or anything our team should know."
            />
          </label>

          <div className="cz-actions">
            <Link className="cz-link-btn" to={startRoute}>View matched catalog</Link>
            <button className="cz-primary-btn" type="button" onClick={handleAddToCart}>
              <IoCartOutline />
              Add custom skin to cart
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
