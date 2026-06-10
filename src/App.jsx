import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/homepage/HomePage";
import Skins from "./pages/skins/skins";
import Stickers from "./pages/stickers/stickers";
import Cases from "./pages/cases1/cases1";
import ScreenProtectors from "./pages/screenprotectors/screenprotectors";
import CategoriesOverview from "./pages/homepage/CategoriesOverview";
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

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/categories" element={<CategoriesOverview />} />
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
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/cart-address" element={<CartAddress />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/confirmation" element={<Confirmation />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;