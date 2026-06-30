import { IconShoppingBagExclamation } from "@tabler/icons-react";

export default function EmptyCart() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="grid place-items-center p-2 bg-surface rounded-full w-25 h-25">
        <IconShoppingBagExclamation className="w-15 h-15" stroke={1.5} />
      </div>
      <div className="flex flex-col items-center gap-2">
        <span className="text-xl">Tu carrito esta vacío</span>
        <p className="text-text-secondary text-center">
          Explora nuestros artículos a buen precio desde nuestra página
          principal
        </p>
      </div>
    </div>
  );
}
