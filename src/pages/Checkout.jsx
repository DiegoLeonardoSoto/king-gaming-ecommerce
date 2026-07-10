import { useNavigate } from "react-router-dom";
import { useCartContext } from "@/contexts/cartContext";
import { useUserContext } from "@/contexts/userContext";
import { sileo } from "sileo";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import ContentContainer from "@/layout/ContentContainer";
import ButtonLink from "@/components/ui/ButtonLink";
import { useOrders } from "@/hooks/useOrders";
import CheckoutCartSummary from "@/components/checkout/CheckoutCartSummary";
import CheckoutCartEmpty from "@/components/checkout/CheckoutCartEmpty";

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, isEmpty, totalPriceCart, quantityCart, clearFromCart } =
    useCartContext();
  const { user, isLoggedIn } = useUserContext();
  const { createOrder, isSubmitting, estimatedDelivery } = useOrders(user);

  const handleSubmit = async (data) => {
    try {
      const newOrder = await createOrder({ cart, totalPriceCart, data });
      clearFromCart();
      navigate(`/checkout/${newOrder.id}`);
    } catch (e) {
      sileo.error({
        title: "Error",
        description: e.message,
      });
    }
  };

  return (
    <ContentContainer>
      <section className="w-full">
        <h1 className="font-heading text-3xl font-bold uppercase text-background mb-8">
          Checkout
        </h1>

        {isEmpty ? (
          <CheckoutCartEmpty />
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            {!isLoggedIn ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-6 py-16 bg-white p-6 rounded-md border border-surface">
                <p className="text-text-secondary text-lg text-center">
                  Es necesario iniciar sesión para continuar con la compra.
                </p>
                <ButtonLink to="/login" state={{ from: "/checkout" }}>
                  INICIAR SESION
                </ButtonLink>
              </div>
            ) : (
              <CheckoutForm
                onSubmit={handleSubmit}
                isProcessing={isSubmitting}
              />
            )}

            <CheckoutCartSummary
              cart={cart}
              quantityCart={quantityCart}
              totalPriceCart={totalPriceCart}
              estimatedDelivery={estimatedDelivery}
            />
          </div>
        )}
      </section>
    </ContentContainer>
  );
}
