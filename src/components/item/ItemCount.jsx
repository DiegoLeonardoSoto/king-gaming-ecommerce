import { IconMinus, IconPlus, IconShoppingCartUp, IconCheck } from "@tabler/icons-react";
import { Link } from "react-router-dom";
import { useCartContext } from "@/contexts/cartContext";
import Button from "@/components/ui/Button";

export default function ItemCount({
  value,
  onChange,
  max,
  min = 1,
  disabled = false,
  product,
  selectedColor,
  onAddToCart,
}) {
  const { cart } = useCartContext();

  const atMin = value <= min;
  const atMax = max != null && value >= max;

  const cartKey = product && selectedColor
    ? `${product.id}-${selectedColor.name}`
    : null;

  // Check if product (by id + color) is already in cart
  const isInCart = cartKey && cart.some((item) => item.cartKey === cartKey);

  if (isInCart) {
    return (
      <div className="flex items-center gap-5">
        <div className="flex items-center gap-2 text-green-600 font-heading uppercase font-bold">
          <IconCheck stroke={2} />
          <span>Agregado</span>
        </div>
        <Link
          to="/cart"
          className="bg-brand text-white px-6 py-3 rounded-md font-heading uppercase font-bold hover:bg-brand/90 transition-colors"
        >
          Ir al carrito
        </Link>
      </div>
    );
  }

  return (
    <div className="flex gap-5">
      <div
        className={`flex-1 inline-flex w-36 items-center border-2 border-background rounded-sm justify-between gap-0 ${
          disabled ? "opacity-40" : ""
        }`}
      >
        <button
          onClick={() => onChange(value - 1)}
          disabled={disabled || atMin}
          className="grid place-items-center text-background hover:text-brand hover:cursor-pointer transition-colors flex-1 p-2 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <IconMinus stroke={2} />
        </button>
        <span className="border-x-2 grid place-items-center border-background flex-2">
          <span className="font-heading text-lg text-background px-4">
            {disabled ? 0 : value}
          </span>
        </span>
        <button
          onClick={() => onChange(value + 1)}
          disabled={disabled || atMax}
          className="grid place-items-center text-background hover:text-brand hover:cursor-pointer transition-colors flex-1 p-2 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <IconPlus stroke={2} />
        </button>
      </div>

      {disabled ? (
        <button
          disabled
          className="flex-3 flex w-full bg-danger text-white rounded-md justify-center items-center font-heading uppercase font-bold cursor-not-allowed"
        >
          Producto sin stock
        </button>
      ) : (
        <Button onClick={onAddToCart} fullWidth>
          Añadir al carrito
          <IconShoppingCartUp stroke={2} />
        </Button>
      )}
    </div>
  );
}
