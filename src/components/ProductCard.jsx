import { Link } from "react-router-dom";
import { IconShieldCheck } from "@tabler/icons-react";
import { IconTruckDelivery } from "@tabler/icons-react";

const formatPrice = (value) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 2,
  }).format(+value);

export default function ProductCard({
  name,
  price,
  brand,
  productImages,
  id,
  freeShipping,
  protectedPurchase,
}) {
  return (
    <Link
      to={`/products/${id}`}
      className="flex flex-col gap-2 bg-surface p-4 rounded-md flex-1 group transition-all hover:-translate-y-6 hover:shadow-2xl relative"
    >
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        {freeShipping && (
          <div className=" border-green-400 border-2 p-1 rounded-sm">
            <IconTruckDelivery className="text-green-500" stroke={2} />
          </div>
        )}
        {protectedPurchase && (
          <div className=" border-brand border-2 p-1 rounded-sm">
            <IconShieldCheck className="text-brand" stroke={2} />
          </div>
        )}
      </div>

      <div className="relative mix-blend-multiply group">
        <img
          src={productImages[1]}
          alt="product"
          className="absolute w-full top-0 left-0 h-80 object-cover z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        />
        <img
          src={productImages[0]}
          alt="product"
          className="w-fit m-auto h-80 object-cover"
        />
      </div>
      <div className="border-t border-text-secondary pt-6">
        <span className="text-gray-600">{brand}</span>
        <p className="text-2xl text-background font-bold">{name}</p>
      </div>
      <h3 className="text-brand font-heading text-2xl font-bold">
        {formatPrice(price)}
      </h3>

      <div className="bg-black text-white px-4 py-2 rounded text-center group-hover:bg-brand duration-200">
        VER MAS
      </div>
    </Link>
  );
}
