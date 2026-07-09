import ButtonLink from "../ui/ButtonLink";

export default function CheckoutCartEmpty() {
  return (
    <div className="flex flex-col items-center justify-center gap-6 py-16">
      <p className="text-text-secondary text-lg">
        No tenés productos en el carrito.
      </p>
      <ButtonLink to="/products">Ver productos</ButtonLink>
    </div>
  );
}
