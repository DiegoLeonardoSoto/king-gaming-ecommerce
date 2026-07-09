import { useCartContext } from "@/contexts/cartContext";
import ContentContainer from "@/layout/ContentContainer";
import CartViewList from "@/components/cartView/CartViewList";
import CartViewSummary from "@/components/cartView/CartViewSummary";
import CartViewEmpty from "@/components/cartView/CartViewEmpty";

export default function CartView() {
  const { cart, isEmpty, totalPriceCart, quantityCart } = useCartContext();

  return (
    <ContentContainer>
      <section className="w-full">
        <h1 className="font-heading text-3xl font-bold uppercase text-background mb-8">
          Mi Carrito
        </h1>
        <h2 className="font-heading font-semibold uppercase text-lg text-background mb-4">
          Productos ({quantityCart})
        </h2>

        {isEmpty ? (
          <CartViewEmpty />
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            <CartViewList cart={cart} />

            <CartViewSummary
              quantityCart={quantityCart}
              totalPriceCart={totalPriceCart}
            />
          </div>
        )}
      </section>
    </ContentContainer>
  );
}
