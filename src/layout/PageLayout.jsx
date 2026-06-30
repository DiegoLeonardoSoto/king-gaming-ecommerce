import { Outlet } from "react-router-dom";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import CartContainer from "@/components/cart/CartContainer";
import CartProvider from "@/contexts/cartProvider";

export default function PageLayout() {
  return (
    <CartProvider>
      <NavBar />
      <CartContainer />
      <main>
        <Outlet />
      </main>
      <Footer />
    </CartProvider>
  );
}
