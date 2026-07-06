import { useUserContext } from "@/contexts/userContext";
import { useOrders } from "@/hooks/useOrders";
import { formatPrice } from "@/utilities/formatPrice";
import { Link } from "react-router-dom";
import { IconReceiptOff, IconLoader2 } from "@tabler/icons-react";
import { formatDate } from "@/utilities/formatDate";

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
            <Link
              to="/products"
              className="bg-background text-white px-8 py-3 rounded-md font-heading uppercase font-bold hover:bg-brand transition-colors"
            >
              Ver productos
            </Link>
          </div>
        )}

        {!loading && !isEmpty && (
          <div className="flex flex-col gap-6">
            {orders.map((order) => {
              const orderDate = order.createdAt
                ? formatDate(order.createdAt)
                : "—";

              const deliveryDate = order.estimatedDelivery
                ? new Date(order.estimatedDelivery).toLocaleDateString(
                    "es-AR",
                    { day: "numeric", month: "long" },
                  )
                : "—";

              const itemCount = order.items?.length || 0;

              return (
                <div
                  key={order.id}
                  className="border border-surface rounded-md overflow-hidden"
                >
                  {/* Items */}
                  <ul className="divide-y divide-surface">
                    {order.items?.map((item, i) => (
                      <li key={i} className="flex gap-4 p-4">
                        <div className="w-16 h-16 shrink-0 rounded-md overflow-hidden bg-surface">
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
                    ))}
                  </ul>

                  {/* Footer */}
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
