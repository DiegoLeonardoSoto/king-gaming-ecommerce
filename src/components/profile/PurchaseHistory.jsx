import { useUserContext } from "@/contexts/userContext";
import { useOrders } from "@/hooks/useOrders";
import { formatPrice } from "@/utilities/formatPrice";
import { IconReceiptOff, IconLoader2 } from "@tabler/icons-react";
import { formatDate } from "@/utilities/formatDate";
import ButtonLink from "@/components/ui/ButtonLink";
import OrderItem from "@/components/OrderItem";

const statusLabels = {
  pending: "Pendiente",
  completed: "Completado",
  canceled: "Cancelado",
};

const statusColors = {
  pending: "bg-yellow-100 text-yellow-800",
  completed: "bg-green-100 text-green-800",
  canceled: "bg-red-100 text-red-800",
};

export default function PurchaseHistory() {
  const { user } = useUserContext();
  const { orders, loading } = useOrders(user);

  const isEmpty = !loading && orders.length === 0;

  return (
    <div className="flex-1 h-full">
      <div className="bg-white border border-surface p-6 h-full overflow-y-auto">
        {loading && (
          <div className="flex flex-col items-center justify-center gap-3 py-16">
            <IconLoader2
              size={32}
              stroke={1.5}
              className="text-text-secondary animate-spin"
            />
            <p className="text-text-secondary font-body">Cargando compras...</p>
          </div>
        )}

        {isEmpty && (
          <div className="flex flex-col items-center justify-center gap-4 py-16">
            <IconReceiptOff
              size={64}
              stroke={1}
              className="text-text-secondary"
            />
            <p className="text-text-secondary text-lg text-center font-body">
              Todavía no tenés compras.
            </p>
            <ButtonLink to="/products">
              Ver productos
            </ButtonLink>
          </div>
        )}

        {!loading && !isEmpty && (
          <div className="flex flex-col gap-6">
            {orders.map((order) => {
              const orderDate = order.createdAt
                ? formatDate(order.createdAt)
                : "—";

              const deliveryDate = order.estimatedDelivery
                ? formatDate(order.estimatedDelivery, {
                    day: "numeric",
                    month: "long",
                  })
                : "—";

              const itemCount = order.items?.length || 0;

              return (
                <div
                  key={order.id}
                  className="border border-surface rounded-md overflow-hidden"
                >
                  {/* ── Items ── */}
                  <ul className="divide-y divide-surface">
                    {order.items?.map((item, i) => (
                      <OrderItem key={i} item={item} />
                    ))}
                  </ul>

                  {/* ── Footer ── */}
                  <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-surface/50 border-t border-surface">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-text-secondary">
                      <span>{orderDate}</span>
                      <span className="hidden sm:inline">·</span>
                      <span>Llega el {deliveryDate}</span>
                      <span className="hidden sm:inline">·</span>
                      <span
                        className={`font-heading uppercase px-2 py-0.5 rounded-full text-xs ${
                          statusColors[order.status] || statusColors.pending
                        }`}
                      >
                        {statusLabels[order.status] || order.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-text-secondary">
                      <span>
                        {itemCount === 1 ? "producto: " : "productos: "}{" "}
                        {itemCount}
                      </span>
                      <span className="font-heading font-bold text-sm text-background">
                        {typeof order.total === "number"
                          ? formatPrice(order.total)
                          : order.total}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
