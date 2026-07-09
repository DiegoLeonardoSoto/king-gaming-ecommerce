import { formatPrice } from "@/utilities/formatPrice";

export default function CheckoutCartSummaryItem({
  cartKey,
  name,
  selectedColor,
  quantity,
  productImages,
  price,
}) {
  return (
    <li key={cartKey} className="flex justify-between items-start">
      <div className="flex gap-3 min-w-0">
        <div className="w-12 h-12 shrink-0">
          <img
            src={productImages[0]}
            alt={name}
            className="w-full h-full object-cover rounded-md"
          />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-background truncate">{name}</p>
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
          <p className="text-xs text-text-secondary">Cantidad: {quantity}</p>
        </div>
      </div>
      <span className="text-sm font-semibold text-background whitespace-nowrap ml-3">
        {formatPrice(price * quantity)}
      </span>
    </li>
  );
}
