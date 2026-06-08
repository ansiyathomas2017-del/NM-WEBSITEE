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
<<<<<<< HEAD
        <Route path="/screenprotectors" element={<ScreenProtectors />} />
=======
        <Route path="/cases/:id" element={<CaseDetailPage />} />
>>>>>>> d53a14e721c757d567e93115b66f85dc568ea195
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