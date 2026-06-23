import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { IoSearch, IoPersonCircle, IoCart, IoClose, IoCloseCircle, IoMenu, IoLogOutOutline, IoBagHandleOutline, IoLocationOutline, IoHeartOutline } from "react-icons/io5";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/useWishlist";
import { isAuthenticated, signOut } from "../utils/auth";
import "./Header.css";

const SEARCH_SUGGESTIONS_DB = [
  "anarc concrete rock",
  "oneplus 11r cybermind",
  "chrome silver",
  "R2 D2 & C-3Po",
  "R2 D2 & C-3Po Xiaomi",
  "carbon fiber skin",
  "matte black skin",
  "clear grip case",
  "developer sticker pack",
  "retro gaming set",
  "cyberpunk crimson skin",
  "vaporwave aesthetic"
];

const allSearchProducts = [
  // Trending/featured products matching screenshots
  { id: 999, title: "Samsung Galaxy S24 Ultra", price: "₹1,599", img: "https://i.pinimg.com/1200x/dc/03/02/dc0302337dcc48b8b95f08bc00d0e9e0.jpg", type: "cases" },
  { id: 1000, title: "iPhone 17 Pro", price: "₹1,599", img: "https://i.pinimg.com/736x/ff/ff/55/ffff55b0d4bcb546c3a7402949af3f90.jpg", type: "cases" },
  { id: 1001, title: "Samsung Galaxy S25", price: "₹1,599", img: "https://i.pinimg.com/1200x/58/e6/c3/58e6c36b01d8575a15b99ba8f1d19531.jpg", type: "cases" },

  // Skins
  { id: 1, title: "iPhone 15 Pro - Seafoam Green Skin", price: "₹1,499", img: "https://i.pinimg.com/736x/1a/47/38/1a4738d7e2ed83f98e823bf22b7a2503.jpg", type: "skins" },
  { id: 2, title: "Galaxy S24 Ultra - Matte Black Skin", price: "₹1,599", img: "https://i.pinimg.com/1200x/dc/03/02/dc0302337dcc48b8b95f08bc00d0e9e0.jpg", type: "skins" },
  { id: 3, title: "Pixel 8 Pro - Coral Matte Skin", price: "₹1,299", img: "https://i.pinimg.com/736x/ff/ff/55/ffff55b0d4bcb546c3a7402949af3f90.jpg", type: "skins" },
  { id: 4, title: "MacBook Pro 16\" - Mahogany Wood Skin", price: "₹2,699", img: "https://i.pinimg.com/1200x/47/3a/22/473a2298390f4c994104b5ead6835885.jpg", type: "skins" },
  { id: 5, title: "Sony A7IV - Brushed Titanium Skin", price: "₹1,899", img: "https://i.pinimg.com/1200x/58/e6/c3/58e6c36b01d8575a15b99ba8f1d19531.jpg", type: "skins" },
  { id: 6, title: "PS5 - Cyberpunk Crimson Skin", price: "₹2,499", img: "https://i.pinimg.com/736x/ff/ff/55/ffff55b0d4bcb546c3a7402949af3f90.jpg", type: "skins" },
  { id: 7, title: "GoPro Hero 12 - Stealth Black Skin", price: "₹999", img: "https://i.pinimg.com/1200x/dc/03/02/dc0302337dcc48b8b95f08bc00d0e9e0.jpg", type: "skins" },
  { id: 8, title: "AirPods Pro 2 - Clear Matte Skin", price: "₹799", img: "https://i.pinimg.com/1200x/2f/00/2c/2f002c723ddd2f5538d0808206e943b4.jpg", type: "skins" },
  { id: 9, title: "Tesla Model Y - Carbon Key Skin", price: "₹699", img: "https://i.pinimg.com/1200x/81/da/75/81da75891cc81951d8bb07553fdae8a0.jpg", type: "skins" },

  // Cases
  { id: 101, title: "iPhone 15 Pro – Clear Grip Case", price: "₹1,599", img: "https://i.pinimg.com/736x/ff/ff/55/ffff55b0d4bcb546c3a7402949af3f90.jpg", type: "cases" },
  { id: 102, title: "iPhone 14 Pro – Aramid Fiber Case", price: "₹3,299", img: "https://i.pinimg.com/1200x/81/da/75/81da75891cc81951d8bb07553fdae8a0.jpg", type: "cases" },
  { id: 103, title: "Everyday Silicone Case", price: "₹999", img: "https://i.pinimg.com/736x/1a/47/38/1a4738d7e2ed83f98e823bf22b7a2503.jpg", type: "cases" },
  { id: 104, title: "iPad Air 5 – Shockproof Bumper", price: "₹2,899", img: "https://i.pinimg.com/1200x/9f/51/20/9f5120c406d15a19b574c3b54b73d738.jpg", type: "cases" },
  { id: 108, title: "Galaxy S24 Ultra – Defender Case", price: "₹3,499", img: "https://i.pinimg.com/1200x/58/e6/c3/58e6c36b01d8575a15b99ba8f1d19531.jpg", type: "cases" },

  // Stickers
  { id: 201, title: "Developer Sticker Pack (50pcs)", price: "₹499", img: "https://i.pinimg.com/1200x/81/da/75/81da75891cc81951d8bb07553fdae8a0.jpg", type: "stickers" },
  { id: 202, title: "Retro Gaming Sticker Set", price: "₹399", img: "https://i.pinimg.com/736x/f7/8c/86/f78c86d61d7404a1a7b355be7993b033.jpg", type: "stickers" },
  { id: 203, title: "Minimalist Typography Stickers", price: "₹599", img: "https://i.pinimg.com/1200x/58/e6/c3/58e6c36b01d8575a15b99ba8f1d19531.jpg", type: "stickers" },
  { id: 204, title: "Holographic Space Pack", price: "₹699", img: "https://i.pinimg.com/736x/1a/47/38/1a4738d7e2ed83f98e823bf22b7a2503.jpg", type: "stickers" },
];

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;
  const { cartCount } = useCart();
  const { wishlistItems } = useWishlist();
  const wishlistCount = wishlistItems.length;

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(() => {
    if (!isAuthenticated()) return null;

    try {
      return JSON.parse(localStorage.getItem("gadget_wrap_user"));
    } catch {
      return null;
    }
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState(() => {
    try {
      const saved = localStorage.getItem("recentSearches");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const dropdownRef = useRef(null);
  const profileRef = useRef(null);

  // Close search when location changes
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setIsSearchOpen(false);
      setIsMobileMenuOpen(false);
      setIsProfileOpen(false);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname]);

  useEffect(() => {
    const closeProfileMenu = (event) => {
      if (!profileRef.current?.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", closeProfileMenu);
    return () => document.removeEventListener("mousedown", closeProfileMenu);
  }, []);

  const handleSignOut = () => {
    signOut();
    setCurrentUser(null);
    setIsProfileOpen(false);
    navigate("/");
  };

  const handleSearchSubmit = () => {
    if (!searchQuery.trim()) return;
    performSearch(searchQuery);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      performSearch(searchQuery);
    }
  };

  const performSearch = (term) => {
    const trimmed = term.trim();
    if (!trimmed) return;

    // Save to recents
    const updated = [trimmed, ...recentSearches.filter(s => s.toLowerCase() !== trimmed.toLowerCase())].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem("recentSearches", JSON.stringify(updated));

    setIsSearchOpen(false);
    setIsMobileMenuOpen(false);

    // Route to appropriate page based on term
    const termLower = trimmed.toLowerCase();
    if (termLower.includes("case")) {
      navigate(`/cases?search=${encodeURIComponent(trimmed)}`);
    } else if (termLower.includes("sticker")) {
      navigate(`/stickers?search=${encodeURIComponent(trimmed)}`);
    } else {
      // Default to skins or see if there is matching products category
      const match = allSearchProducts.find(p => p.title.toLowerCase().includes(termLower));
      if (match) {
        if (match.type === "cases") {
          navigate(`/cases?search=${encodeURIComponent(trimmed)}`);
        } else if (match.type === "stickers") {
          navigate(`/stickers?search=${encodeURIComponent(trimmed)}`);
        } else {
          navigate(`/skins?search=${encodeURIComponent(trimmed)}`);
        }
      } else {
        navigate(`/skins?search=${encodeURIComponent(trimmed)}`);
      }
    }
  };

  const handleProductClick = (p) => {
    // Save product title to recent searches too on click
    const updated = [p.title, ...recentSearches.filter(s => s.toLowerCase() !== p.title.toLowerCase())].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem("recentSearches", JSON.stringify(updated));
    setIsSearchOpen(false);
  };

  const removeRecentSearch = (term) => {
    const updated = recentSearches.filter(s => s !== term);
    setRecentSearches(updated);
    localStorage.setItem("recentSearches", JSON.stringify(updated));
  };

  const clearAllRecent = () => {
    setRecentSearches([]);
    localStorage.removeItem("recentSearches");
  };

  // Filter recommendations & products
  const suggestions = searchQuery
    ? SEARCH_SUGGESTIONS_DB.filter(s => s.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 5)
    : [];

  const matchedProducts = searchQuery
    ? allSearchProducts.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 3)
    : allSearchProducts.slice(0, 3); // Trending/Featured products when empty

  return (
    <>
    <div className="hp-header-wrapper">
      <div className="hp-announce">Free shipping on orders over ₹4,000 — Limited time</div>

      <header className={`hp-header ${isSearchOpen ? "hp-header-search-active" : ""} ${isMobileMenuOpen ? "hp-header-menu-active" : ""}`}>
        {isSearchOpen ? (
          <div className="hp-search-overlay shared-container">
            <div className="hp-search-input-container">
              <div className="hp-search-input-wrapper">
                <input
                  type="text"
                  className="hp-search-input"
                  placeholder="Search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  autoFocus
                />
                {searchQuery && (
                  <IoCloseCircle className="hp-search-clear-icon" onClick={() => setSearchQuery("")} />
                )}
                <IoSearch className="hp-search-input-icon" onClick={handleSearchSubmit} />
              </div>
              <button className="hp-search-close-btn" onClick={() => setIsSearchOpen(false)}>
                <IoClose />
              </button>

              {/* Search dropdown panel */}
              <div className="hp-search-dropdown" ref={dropdownRef} onClick={(e) => e.stopPropagation()}>
                {/* Left Column: Suggestions or Recent Searches */}
                <div className="hp-search-col-left">
                  {searchQuery ? (
                    <>
                      <div className="hp-search-section-title">Suggestions</div>
                      {suggestions.length === 0 ? (
                        <div className="hp-search-no-items">No suggestions found</div>
                      ) : (
                        <div className="hp-search-list">
                          {suggestions.map((s) => (
                            <div key={s} className="hp-search-suggest-item" onClick={() => performSearch(s)}>
                              <IoSearch className="hp-search-suggest-icon" />
                              <span>{s}</span>
                            </div>
                          ))}
                        </div>
                      )}
                      
                      <div className="hp-search-bottom-link" onClick={() => performSearch(searchQuery)}>
                        <span>Search for "{searchQuery}"</span>
                        <span className="hp-search-arrow">→</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="hp-search-section-title hp-recent-title-row">
                        <span>Recent Searches</span>
                        {recentSearches.length > 0 && (
                          <button className="hp-search-clear-all" onClick={clearAllRecent}>Clear All</button>
                        )}
                      </div>
                      {recentSearches.length === 0 ? (
                        <div className="hp-search-no-items">No recent searches</div>
                      ) : (
                        <div className="hp-search-list">
                          {recentSearches.map((s) => (
                            <div key={s} className="hp-search-recent-item" onClick={() => performSearch(s)}>
                              <div className="hp-search-recent-text">
                                <IoSearch className="hp-search-suggest-icon" />
                                <span>{s}</span>
                              </div>
                              <button
                                className="hp-search-delete-btn"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  removeRecentSearch(s);
                                }}
                              >
                                ×
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>

                {/* Right Column: Matching Products or Trending Products */}
                <div className="hp-search-col-right">
                  <div className="hp-search-section-title">
                    {searchQuery ? "Products" : "Trending Products"}
                  </div>
                  {matchedProducts.length === 0 ? (
                    <div className="hp-search-no-items">No products found</div>
                  ) : (
                    <div className="hp-search-product-list">
                      {matchedProducts.map((p) => {
                        let linkPath = `/${p.type}`;
                        if (p.type === "skins") {
                          linkPath = `/skins/${p.id}`;
                        }
                        return (
                          <Link
                            key={p.id}
                            to={linkPath}
                            className="hp-search-prod-item"
                            onClick={() => handleProductClick(p)}
                          >
                            <img src={p.img} alt={p.title} className="hp-search-prod-img" />
                            <div className="hp-search-prod-info">
                              <span className="hp-search-prod-title">{p.title}</span>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="hp-header-inner shared-container">
            <Link className="hp-logo" to="/categories">
              <img src="/src/assets/logo.png" alt="IM Logo" className="hp-logo-img" />
            </Link>
            <nav className="hp-nav">
              <Link to="/" className={currentPath === "/" ? "hp-nav-active" : ""}>Home</Link>
              <Link to="/skins" className={currentPath === "/skins" ? "hp-nav-active" : ""}>Skins</Link>
              <Link to="/cases" className={currentPath === "/cases" ? "hp-nav-active" : ""}>Cases</Link>
              <Link to="/screenprotectors" className={currentPath === "/screenprotectors" ? "hp-nav-active" : ""}>Screen Protectors</Link>
              <Link to="/accessories" className={currentPath === "/accessories" ? "hp-nav-active" : ""}>Accessories</Link>
            </nav>
            <div className="hp-header-actions">
              <button
                className="hp-mobile-menu-btn"
                onClick={() => setIsMobileMenuOpen((open) => !open)}
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMobileMenuOpen}
                type="button"
              >
                {isMobileMenuOpen ? <IoClose /> : <IoMenu />}
              </button>
              <button className="hp-action-btn" onClick={() => {
                setIsMobileMenuOpen(false);
                setIsSearchOpen(true);
              }}>
                <IoSearch className="hp-action-icon" />
                <span>Search</span>
              </button>
              <Link
                to="/wishlist"
                className={`hp-action-btn hp-wishlist-btn ${currentPath === "/wishlist" ? "hp-wishlist-active" : ""}`}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <IoHeartOutline className="hp-action-icon" />
                {wishlistCount > 0 && <span className="hp-cart-badge">{wishlistCount}</span>}
                <span>Wishlist</span>
              </Link>
              {currentUser ? (
                <div
                  className={`hp-profile-wrap ${isProfileOpen ? "hp-profile-open" : ""}`}
                  ref={profileRef}
                >
                  <button
                    type="button"
                    className="hp-action-btn hp-profile-trigger"
                    aria-label="Open profile menu"
                    aria-haspopup="menu"
                    aria-expanded={isProfileOpen}
                    onClick={() => setIsProfileOpen((open) => !open)}
                  >
                    <IoPersonCircle className="hp-action-icon" />
                    <span>Profile</span>
                  </button>

                  <div className="hp-profile-dropdown" role="menu">
                    <div className="hp-profile-user">
                      <span className="hp-profile-avatar" aria-hidden="true">
                        {currentUser.name.charAt(0).toUpperCase()}
                      </span>
                      <span className="hp-profile-user-copy">
                        <strong>{currentUser.name}</strong>
                        <span>{currentUser.identifier}</span>
                      </span>
                    </div>
                    <nav className="hp-profile-links" aria-label="Profile navigation">
                      <Link to="/orders" role="menuitem"><IoBagHandleOutline /> My Orders</Link>
                      <Link to="/addresses" role="menuitem"><IoLocationOutline /> Address</Link>
                      <Link to="/wishlist" role="menuitem"><IoHeartOutline /> Wishlist</Link>
                    </nav>
                    <button type="button" className="hp-profile-signout" role="menuitem" onClick={handleSignOut}>
                      <IoLogOutOutline />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div
                  className={`hp-profile-wrap ${isProfileOpen ? "hp-profile-open" : ""}`}
                  ref={profileRef}
                >
                  <button
                    type="button"
                    className="hp-action-btn hp-profile-trigger"
                    aria-label="Open account menu"
                    aria-haspopup="menu"
                    aria-expanded={isProfileOpen}
                    onClick={() => setIsProfileOpen((open) => !open)}
                  >
                    <IoPersonCircle className="hp-action-icon" />
                    <span>Profile</span>
                  </button>

                  <div className="hp-profile-dropdown hp-profile-dropdown--guest" role="menu">
                    <nav className="hp-profile-links" aria-label="Account navigation">
                      <Link to="/signin" role="menuitem" onClick={() => setIsProfileOpen(false)}>
                        Sign In
                      </Link>
                      <Link to="/signup" role="menuitem" onClick={() => setIsProfileOpen(false)}>
                        Create Account
                      </Link>
                    </nav>
                  </div>
                </div>
              )}
              <Link to="/cart" className="hp-action-btn hp-cart-btn">
                <IoCart className="hp-action-icon" />
                {cartCount > 0 && <span className="hp-cart-badge">{cartCount}</span>}
                <span>Cart</span>
              </Link>
            </div>
            <nav className="hp-mobile-nav" aria-label="Mobile navigation">
              <Link to="/" className={currentPath === "/" ? "hp-nav-active" : ""}>Home</Link>
              <Link to="/skins" className={currentPath === "/skins" ? "hp-nav-active" : ""}>Skins</Link>
              <Link to="/cases" className={currentPath === "/cases" ? "hp-nav-active" : ""}>Cases</Link>
              <Link to="/screenprotectors" className={currentPath === "/screenprotectors" ? "hp-nav-active" : ""}>Screen Protectors</Link>
              <Link to="/accessories" className={currentPath === "/accessories" ? "hp-nav-active" : ""}>Accessories</Link>
            </nav>
          </div>
        )}
      </header>

      {/* Background Dimmer Backdrop */}
      {(isSearchOpen || isMobileMenuOpen) && (
        <div className="hp-search-backdrop" onClick={() => {
          setIsSearchOpen(false);
          setIsMobileMenuOpen(false);
        }} />
      )}
    </div>
    <div className="hp-header-spacer" aria-hidden="true" />
    </>
  );
}
