import { Outlet } from "react-router-dom";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import CartContainer from "@/components/cart/CartContainer";
import CartProvider from "@/contexts/cartProvider";
import Breadcrum from "@/components/Breadcrum";

export default function PageLayout() {
  return (
    <CartProvider>
      <NavBar />
      <CartContainer />
      <main className="mt-24">
        <Breadcrum />
        <Outlet />
      </main>
      <Footer />
    </CartProvider>
  );
}
