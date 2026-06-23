import { useEffect } from "react";
import { BrowserRouter, Navigate, Routes, Route, useLocation } from "react-router-dom";
import { isAuthenticated } from "./utils/auth";
import HomePage from "./pages/homepage/HomePage";
import Skins from "./pages/skins/skins";
import Stickers from "./pages/stickers/stickers";
import Cases from "./pages/cases1/cases1";
import ScreenProtectors from "./pages/screenprotectors/screenprotectors";
import CategoriesOverview from "./pages/homepage/CategoriesOverview";
import DeviceCategoryPage from "./pages/homepage/DeviceCategoryPage";
import SkinDetailPage from "./pages/skins page/skinspage";
import CaseDetailPage from "./pages/case page/casepage";
import SignIn from "./pages/signin/signin";
import SignUp from "./pages/signup/signup";
import Cart from "./pages/cart/cart";
import CartAddress from "./pages/cartaddress/cartaddress";
import Payment from "./pages/payment/payment";
import Confirmation from "./pages/confirmation/confirmation";
import Posters from "./pages/posters/posters";
import PosterDetailPage from "./pages/poster page/posterpage";
import Customize from "./pages/customize/customize";
import Search from "./pages/search/search";
import StickerDetailPage from "./pages/sticker page/stickerpage";
import Track from "./pages/track/track";
import Accessories from "./pages/accessories/accessories";
import ScreenProtectorDetailPage from "./pages/screenprotectors/screenprotectorpage";
import AccessoryDetailPage from "./pages/accessories/accessorypage";
import CompanyPage from "./pages/company/CompanyPage";
import Wishlist from "./pages/wishlist/Wishlist";
import Orders from "./pages/orders/Orders";
import Addresses from "./pages/addresses/Addresses";
import AccountProfile from "./pages/account/AccountProfile";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const frame = window.requestAnimationFrame(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: "instant", block: "start" });
      });

      return () => window.cancelAnimationFrame(frame);
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}

function CheckoutRoute({ children }) {
  const location = useLocation();

  if (!isAuthenticated()) {
    const returnTo = encodeURIComponent(`${location.pathname}${location.search}`);
    return <Navigate to={`/signin?returnTo=${returnTo}`} replace />;
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/categories" element={<CategoriesOverview />} />
        <Route path="/category/:categoryId" element={<DeviceCategoryPage />} />
        <Route path="/skins" element={<Skins />} />
        <Route path="/skins/:id" element={<SkinDetailPage />} />
        <Route path="/stickers" element={<Stickers />} />
        <Route path="/cases" element={<Cases />} />
        <Route path="/cases/:id" element={<CaseDetailPage />} />
        <Route path="/screenprotectors" element={<ScreenProtectors />} />
        <Route path="/screenprotectors/:id" element={<ScreenProtectorDetailPage />} />
        <Route path="/accessories" element={<Accessories />} />
        <Route path="/accessories/:id" element={<AccessoryDetailPage />} />
        <Route path="/posters" element={<Posters />} />
        <Route path="/posters/:id" element={<PosterDetailPage />} />
        <Route path="/customize" element={<Customize />} />
        <Route path="/search" element={<Search />} />
        <Route path="/stickers/:id" element={<StickerDetailPage />} />
        <Route path="/track" element={<Track />} />
        <Route path="/about" element={<CompanyPage page="about" />} />
        <Route path="/careers" element={<CompanyPage page="careers" />} />
        <Route path="/privacy-policy" element={<CompanyPage page="privacy" />} />
        <Route path="/terms-of-service" element={<CompanyPage page="terms" />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/account/profile" element={<CheckoutRoute><AccountProfile /></CheckoutRoute>} />
        <Route path="/addresses" element={<CheckoutRoute><Addresses /></CheckoutRoute>} />
        <Route path="/orders" element={<CheckoutRoute><Orders /></CheckoutRoute>} />
        <Route path="/cart-address" element={<CheckoutRoute><CartAddress /></CheckoutRoute>} />
        <Route path="/payment" element={<CheckoutRoute><Payment /></CheckoutRoute>} />
        <Route path="/confirmation" element={<CheckoutRoute><Confirmation /></CheckoutRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
