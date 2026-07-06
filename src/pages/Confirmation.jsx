import { Link, useLocation, Navigate } from "react-router-dom";
import { IconCircleCheck, IconTruckDelivery } from "@tabler/icons-react";
import { formatPrice } from "@/utilities/formatPrice";
import ContentContainer from "@/layout/ContentContainer";

export default function Confirmation() {
  const location = useLocation();
  const order = location.state;

  if (!order) {
    return <Navigate to="/" replace />;
  }

  const deliveryDate = order.estimatedDelivery
    ? new Date(order.estimatedDelivery).toLocaleDateString("es-AR", {
        weekday: "long",
        day: "numeric",
        month: "long",
      })
    : "—";

  return (
    <ContentContainer>
      <section className="w-full max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <IconCircleCheck
            size={80}
            stroke={1.5}
            className="text-green-500 mb-6"
          />
          <h1 className="font-heading text-3xl font-bold uppercase text-background mb-2">
            ¡Pedido confirmado!
          </h1>
          <p className="text-text-secondary font-body text-lg">
            Tu orden fue creada con éxito. Recibirás una confirmación por email.
          </p>
        </div>

        {/* Entrega */}
        <div className="bg-white border border-surface rounded-md p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <IconTruckDelivery
              size={24}
              stroke={1.5}
              className="text-brand"
            />
            <h2 className="font-heading font-semibold uppercase text-background">
              Entrega estimada
            </h2>
          </div>
          <p className="text-text-secondary font-body">
            Llega el{" "}
            <span className="font-semibold text-background">
              {deliveryDate}
            </span>{" "}
            a {order.shipping?.address}, {order.shipping?.city},{" "}
            {order.shipping?.zip}.
          </p>
        </div>

        {/* Resumen */}
        <div className="bg-white border border-surface rounded-md overflow-hidden mb-8">
          <div className="p-6 border-b border-surface">
            <h2 className="font-heading font-semibold uppercase text-background">
              Resumen del pedido
            </h2>
          </div>

          <ul className="divide-y divide-surface">
            {order.items?.map((item, i) => (
              <li key={i} className="flex gap-4 p-4">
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
                  <p className="font-heading font-semibold text-sm text-background truncate">
                    {item.name}
                  </p>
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

          <div className="flex justify-between items-center px-6 py-4 bg-surface/50 border-t border-surface">
            <span className="text-sm text-text-secondary">
              {order.items?.length || 0}{" "}
              {order.items?.length === 1 ? "producto" : "productos"}
            </span>
            <span className="font-heading font-bold text-lg text-background">
              {typeof order.total === "number"
                ? formatPrice(order.total)
                : order.total}
            </span>
          </div>
        </div>

        {/* Acciones */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/profile"
            className="bg-background text-white px-8 py-3 rounded-md font-heading uppercase font-bold hover:bg-brand transition-colors text-center"
          >
            Ver mis compras
          </Link>
          <Link
            to="/products"
            className="border-2 border-background text-background px-8 py-3 rounded-md font-heading uppercase font-bold hover:bg-background hover:text-white transition-colors text-center"
          >
            Seguir comprando
          </Link>
        </div>
      </section>
    </ContentContainer>
  );
}
