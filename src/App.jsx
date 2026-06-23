import { Routes, Route } from "react-router-dom";
import { Toaster } from "sileo";
import "sileo/styles.css";
import { CartProvider } from "./contexts/CartContext";

/* ── Pages (placeholder imports) ── */
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import About from "./pages/About";
import Profile from "./pages/Profile";

export default function App() {
  return (
    <CartProvider>
      <Toaster
        position="top-right"
        theme="dark"
        offset={{ top: 16, right: 16 }}
        options={{ roundness: 12, autopilot: true }}
      />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/about" element={<About />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </CartProvider>
  );
}
