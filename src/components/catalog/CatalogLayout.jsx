import { IoCheckmarkCircle } from "react-icons/io5";
import Header from "../Header";
import Footer from "../Footer";
import "./catalog.css";

export default function CatalogLayout({ children, toastMessage }) {
  return (
    <div className="catalog">
      <Header />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="catalog-toast">
          <IoCheckmarkCircle className="catalog-toast-icon" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Shared Page Content Container */}
      <div className="shared-container">
        {children}
      </div>

      <Footer />
    </div>
  );
}
