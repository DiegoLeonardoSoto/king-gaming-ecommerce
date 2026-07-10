import { useCartContext } from "@/contexts/cartContext";
import { formatPrice } from "@/utilities/formatPrice";
import QuantityStepper from "../ui/QuantityStepper";
import { IconTrash } from "@tabler/icons-react";

export default function CartViewItem({
  cartKey,
  productImages,
  name,
  stock,
  selectedColor,
  price,
  quantity,
}) {
  const { removeFromCart, increaseQuantity, decreaseQuantity } =
    useCartContext();
  return (
    <li
      key={cartKey}
      className="flex flex-col md:flex-row gap-4 bg-white p-4 justify-between rounded-md border border-surface"
    >
      <div className="flex flex-row gap-4">
        <div className=" w-30 h-30 md:w-20 md:h-20 shrink-0">
          <img
            src={productImages[0]}
            alt={name}
            className="w-full h-full object-cover rounded-md"
          />
        </div>

        <div className="flex flex-col justify-between flex-1 min-w-0">
          <div>
            <p className="font-heading font-semibold text-background truncate">
              {name}
            </p>
            {selectedColor && (
              <p className="text-xs text-text-secondary">
                Color: {selectedColor.name}{" "}
                <span
                className="inline-block w-3 h-3 rounded-full border border-surface align-middle"
                style={{
                  backgroundColor: selectedColor.hex,
                }}
              />
            </p>
          )}
          <p className="text-sm text-text-secondary">
            {formatPrice(price)} c/u
          </p>
        </div>
        <QuantityStepper
          value={quantity}
          onChange={(newQty) => {
            if (newQty > quantity) increaseQuantity(cartKey);
            else decreaseQuantity(cartKey);
          }}
          max={stock}
          min={1}
        />
      </div>
      </div>

      <div className="flex items-center gap-3">
        <p className="font-heading font-bold text-background whitespace-nowrap">
          {formatPrice(price * quantity)}
        </p>
        <button
          type="button"
          className="p-2 rounded-md hover:bg-red-50 hover:text-red-500 hover:cursor-pointer transition-colors duration-200"
          aria-label={`Eliminar ${name}`}
          onClick={() => removeFromCart(cartKey)}
        >
          <IconTrash stroke={2} size={18} />
        </button>
      </div>
    </li>
  );
}
