import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/homepage/HomePage";
import Skins from "./pages/skins/skins";
import Stickers from "./pages/stickers/stickers";
import Cases from "./pages/cases1/cases1";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/skins" element={<Skins />} />
        <Route path="/stickers" element={<Stickers />} />
        <Route path="/cases" element={<Cases />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;