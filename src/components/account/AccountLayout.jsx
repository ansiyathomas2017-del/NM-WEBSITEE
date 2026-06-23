import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  IoPersonOutline,
  IoTimeOutline,
  IoLocationOutline,
  IoHeartOutline,
  IoLogOutOutline,
} from "react-icons/io5";
import Header from "../Header";
import Footer from "../Footer";
import { signOut } from "../../utils/auth";
import "./AccountLayout.css";

const NAV_ITEMS = [
  { key: "profile", label: "USER PROFILE", to: "/account/profile", icon: IoPersonOutline },
  { key: "orders", label: "ORDER HISTORY", to: "/orders", icon: IoTimeOutline },
  { key: "addresses", label: "ADDRESSES", to: "/addresses", icon: IoLocationOutline },
  { key: "wishlist", label: "WISHLIST", to: "/wishlist", icon: IoHeartOutline },
];

function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem("gadget_wrap_user"));
  } catch {
    return null;
  }
}

export default function AccountLayout({ activeNav, children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const user = getCurrentUser();

  const handleSignOut = () => {
    signOut();
    navigate("/");
  };

  const resolvedActive = activeNav || NAV_ITEMS.find((item) => location.pathname.startsWith(item.to))?.key;

  return (
    <div className="acct-page">
      <Header />
      <div className="acct-shell shared-container">
        <aside className="acct-sidebar">
          <div className="acct-profile-card">
            <span className="acct-profile-avatar" aria-hidden="true">
              <IoPersonOutline />
            </span>
            <div className="acct-profile-copy">
              <strong>{user?.name || "Guest User"}</strong>
              <span>{user?.identifier || "Not signed in"}</span>
            </div>
          </div>

          <nav className="acct-nav" aria-label="Account navigation">
            {NAV_ITEMS.map(({ key, label, to, icon: Icon }) => (
              <Link
                key={key}
                to={to}
                className={`acct-nav-link ${resolvedActive === key ? "acct-nav-link-active" : ""}`}
              >
                <Icon aria-hidden="true" />
                <span>{label}</span>
              </Link>
            ))}
            <button type="button" className="acct-nav-link acct-nav-logout" onClick={handleSignOut}>
              <IoLogOutOutline aria-hidden="true" />
              <span>LOG OUT</span>
            </button>
          </nav>
        </aside>

        <main className="acct-main">{children}</main>
      </div>
      <Footer />
    </div>
  );
}
