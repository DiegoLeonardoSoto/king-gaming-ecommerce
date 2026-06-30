import { useCart } from "@/contexts/cartContext";
import Cart from "./Cart";

export default function CartContainer() {
  const { isOpen, closeCart } = useCart();

  return (
    <div
      onClick={closeCart}
      className={`fixed top-0 h-screen w-screen bg-background/20 z-60  ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none "}transition-all duration-200`}
    >
      <Cart isOpen={isOpen} />
    </div>
  );
}
