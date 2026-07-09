import ButtonLink from "../ui/ButtonLink";

export default function CartViewSummary({ quantityCart, totalPriceCart }) {
  return (
    <div className="flex-1">
      <div className="bg-white p-6 rounded-md border border-surface sticky top-28">
        <h2 className="font-heading font-semibold uppercase text-lg text-background mb-4">
          Resumen
        </h2>

        <div className="flex flex-col gap-3">
          <div className="flex justify-between text-text-secondary">
            <span>Unidades</span>
            <span>{quantityCart}</span>
          </div>

          <hr className="text-surface" />

          <div className="flex justify-between text-xl font-heading font-bold text-background">
            <span>Total</span>
            <span>{totalPriceCart}</span>
          </div>
        </div>

        <ButtonLink to="/checkout" fullWidth className="mt-6 text-center">
          Ir a pagar
        </ButtonLink>
      </div>
    </div>
  );
}
