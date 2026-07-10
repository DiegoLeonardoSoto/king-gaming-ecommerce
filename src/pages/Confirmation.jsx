import { useParams, Navigate } from "react-router-dom";
import {
  IconCircleCheck,
  IconTruckDelivery,
} from "@tabler/icons-react";
import { formatPrice } from "@/utilities/formatPrice";
import { formatDate } from "@/utilities/formatDate";
import ContentContainer from "@/layout/ContentContainer";
import ButtonLink from "@/components/ui/ButtonLink";
import OrderItem from "@/components/OrderItem";
import ConfirmationSkeleton from "@/components/ConfirmationSkeleton";
import { useUserContext } from "@/contexts/userContext";
import { useOrders } from "@/hooks/useOrders";
import { useState, useEffect } from "react";

export default function Confirmation() {
  const { orderId } = useParams();
  const { user } = useUserContext();
  const { fetchOrderById } = useOrders(user);
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!orderId) return;

    let cancelled = false;

    (async () => {
      const result = await fetchOrderById(orderId);
      if (!cancelled) {
        setOrder(result);
        setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [orderId, fetchOrderById]);

  if (!user) {
    return <Navigate to="/" replace />;
  }

  if (loading) {
    return <ConfirmationSkeleton />;
  }

  if (!order) {
    return <Navigate to="/" replace />;
  }

  const deliveryDate = order.estimatedDelivery
    ? formatDate(order.estimatedDelivery, {
        weekday: "long",
        day: "numeric",
        month: "long",
      })
    : "—";

  return (
    <ContentContainer>
      <section className="w-full max-w-2xl mx-auto">
        {/* ── Header ── */}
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
            Tu orden fue creada con éxito.
          </p>
        </div>

        {/* ── Entrega ── */}
        <div className="bg-white border border-surface rounded-md p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <IconTruckDelivery size={24} stroke={1.5} className="text-brand" />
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

        {/* ── Resumen ── */}
        <div className="bg-white border border-surface rounded-md overflow-hidden mb-8">
          <div className="p-6 border-b border-surface">
            <h2 className="font-heading font-semibold uppercase text-background">
              Resumen del pedido
            </h2>
          </div>

          <ul className="divide-y divide-surface">
            {order.items?.map((item, i) => (
              <OrderItem key={i} item={item} />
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

        {/* ── Acciones ── */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <ButtonLink to="/profile">Ver mis compras</ButtonLink>
          <ButtonLink to="/products" variant="secondary">
            Seguir comprando
          </ButtonLink>
        </div>
      </section>
    </ContentContainer>
  );
}
