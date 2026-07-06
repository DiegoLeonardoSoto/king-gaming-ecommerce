import { IconReceiptOff } from "@tabler/icons-react";
import { Link } from "react-router-dom";

export default function PurchaseHistory() {
  return (
    <div className="flex-1 h-full">
      <div className="bg-white border border-surface p-6 h-full">
        <h2 className="font-heading text-xl font-bold uppercase text-background mb-6">
          Mis compras
        </h2>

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
      </div>
    </div>
  );
}
