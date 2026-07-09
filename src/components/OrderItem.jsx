import { Link } from "react-router-dom";
import { formatPrice } from "@/utilities/formatPrice";

export default function OrderItem({ item }) {
  return (
    <li className="flex gap-4 p-4">
      <div className="w-14 h-14 shrink-0 rounded-md overflow-hidden bg-surface">
        {item.image && (
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        )}
      </div>

      <div className="flex-1 min-w-0">
        {item.slug ? (
          <Link
            to={`/products/${item.slug}`}
            className="font-heading font-semibold text-sm text-background hover:text-brand transition-colors truncate block"
          >
            {item.name}
          </Link>
        ) : (
          <p className="font-heading font-semibold text-sm text-background truncate">
            {item.name}
          </p>
        )}

        {item.selectedColor?.name && (
          <p className="text-xs text-text-secondary mt-0.5">
            Color: {item.selectedColor.name}
          </p>
        )}

        <div className="flex justify-between items-end mt-1">
          <span className="text-sm text-text-secondary">
            Cantidad: {item.quantity}
          </span>
          <span className="text-sm font-semibold text-background">
            {formatPrice(item.price * item.quantity)}
          </span>
        </div>
      </div>
    </li>
  );
}
