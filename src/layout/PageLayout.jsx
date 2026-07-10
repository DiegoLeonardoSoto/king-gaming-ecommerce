import { Outlet } from "react-router-dom";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import CartContainer from "@/components/cart/CartContainer";
import CartProvider from "@/contexts/cartProvider";
import Breadcrum from "@/components/Breadcrum";
import UserProvider from "@/contexts/userProvider";

export default function PageLayout() {
  return (
    <UserProvider>
      <CartProvider>
        <NavBar />
        <CartContainer />
        <main className="min-h-dvh pt-16 md:pt-24">
          <Breadcrum />
          <Outlet />
        </main>
        <Footer />
      </CartProvider>
    </UserProvider>
  );
}
