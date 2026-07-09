import { formatDate } from "@/utilities/formatDate";
import CheckoutCartSummaryItem from "./CheckoutCartSummaryItem";

export default function CheckoutCartSummary({
  cart,
  quantityCart,
  totalPriceCart,
  estimatedDelivery,
}) {
  return (
    <div className="flex-1">
      <div className="bg-white p-6 rounded-md border border-surface h-full top-28">
        <h2 className="font-heading font-semibold uppercase text-lg text-background mb-4">
          Tu pedido
        </h2>

        <ul className="flex flex-col gap-3 mb-4">
          {cart.map((item) => (
            <CheckoutCartSummaryItem key={item.cartKey} {...item} />
          ))}
        </ul>

        <hr className="text-surface mb-4" />

        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-text-secondary text-sm">
            <span>Unidades</span>
            <span>{quantityCart}</span>
          </div>
          <div className="flex justify-between text-xl font-heading font-bold text-background">
            <span>Total</span>
            <span>{totalPriceCart}</span>
          </div>
          <hr className="text-surface" />
          <div className="flex justify-between text-text-secondary text-sm">
            <span>Entrega estimada</span>
            <span>
              {formatDate(estimatedDelivery, {
                weekday: "long",
                day: "numeric",
                month: "long",
              })}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
