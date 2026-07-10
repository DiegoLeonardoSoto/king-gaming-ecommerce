import { Routes, Route } from "react-router-dom";
import { Toaster } from "sileo";
import "sileo/styles.css";
import ScrollToTop from "./components/ScrollToTop";

/* ── Pages (placeholder imports) ── */
import Home from "./pages/Home";
import ItemListContainer from "./pages/ItemListContainer";
import ItemDetailContainer from "./pages/ItemDetailContainer";
import CartView from "./pages/CartView";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import About from "./pages/About";
import Profile from "./pages/Profile";
import Confirmation from "./pages/Confirmation";
import PageLayout from "./layout/PageLayout";

export default function App() {
  return (
    <>
      <Toaster position="bottom-right" theme="system" />
      <ScrollToTop />
      <Routes>
      <Route element={<PageLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ItemListContainer />} />
        <Route path="/products/:slugProduct" element={<ItemDetailContainer />} />
        <Route path="/cart" element={<CartView />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/about" element={<About />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/checkout/:orderId" element={<Confirmation />} />
      </Route>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
    </Routes>
    </>
  );
}
