import { IconShoppingCart } from "@tabler/icons-react";
import { useCartContext } from "@/contexts/cartContext";

export default function CartButton() {
  const { openCart, quantityCart } = useCartContext();

  return (
    <button
      className={`relative rounded-full p-2 transition-colors duration-200 hover:cursor-pointer hover:bg-brand hover:text-white ${
        quantityCart > 0 ? "bg-surface" : ""
      }`}
      type="button"
      onClick={() => openCart()}
    >
      <IconShoppingCart />

      {quantityCart > 0 && (
        <div className="absolute text-xs font-body grid place-items-center w-7 h-6 -top-1 -right-2 bg-red-500 text-white rounded-full z-50">
          {quantityCart}
        </div>
      )}
    </button>
  );
}
