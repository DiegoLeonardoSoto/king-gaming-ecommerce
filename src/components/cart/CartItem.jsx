import { useCartContext } from "@/contexts/cartContext";
import { formatPrice } from "@/utilities/formatPrice";
import { IconTrash } from "@tabler/icons-react";

export default function CartItem({ item }) {
  const { removeFromCart } = useCartContext();

  return (
    <div className="flex gap-2">
      <div className="flex-2 object-cover">
        <img src={item.productImages[0]} alt={item.name} />
      </div>

      <div className="flex-4 flex flex-col gap-1">
        <p className="font-light">{item.name}</p>
        {item.selectedColor && (
          <p className="text-xs text-text-secondary">
            Color: {item.selectedColor.name}{" "}
            <span
              className="inline-block w-3 h-3 rounded-full border border-surface align-middle"
              style={{ backgroundColor: item.selectedColor.hex }}
            />
          </p>
        )}
        <p className="font-bold">{formatPrice(item.price)}</p>
        <p className="font-light text-sm">Unidades: {item.quantity}</p>
      </div>

      <div className="flex-1 flex flex-col items-center">
        <button
          className="p-2 hover:bg-surface hover:cursor-pointer"
          aria-label={`Eliminar ${item.name}`}
          onClick={() => removeFromCart(item.cartKey)}
        >
          <IconTrash stroke={2} />
        </button>
      </div>
    </div>
  );
}
