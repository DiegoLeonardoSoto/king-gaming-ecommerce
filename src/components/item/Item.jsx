import { useState } from "react";
import { Link } from "react-router-dom";
import { IconShieldCheck, IconTruckDelivery } from "@tabler/icons-react";
import { formatPrice } from "@/utilities/formatPrice";
import ImageLoader from "@/components/ui/ImageLoader";

export default function Item({
  name,
  price,
  brand,
  productImages,
  slug,
  freeShipping,
  protectedPurchase,
}) {
  const [primaryLoaded, setPrimaryLoaded] = useState(false);

  return (
    <Link
      to={`/products/${slug}`}
      className="flex flex-col justify-between gap-1 bg-surface p-2.5 rounded-md flex-1 group relative"
    >
      <div className="absolute top-4 right-4 flex flex-col gap-2 z-30">
        {freeShipping && (
          <div className="bg-surface border-green-400 border-2 p-1 rounded-sm">
            <IconTruckDelivery className="text-green-500" stroke={2} />
          </div>
        )}
        {protectedPurchase && (
          <div className="bg-surface border-brand border-2 p-1 rounded-sm">
            <IconShieldCheck className="text-brand" stroke={2} />
          </div>
        )}
      </div>

      <div className="relative mix-blend-multiply group">
        {productImages[1] && (
          <img
            src={productImages[1]}
            alt={name}
            className="absolute inset-0 w-full h-full object-cover z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          />
        )}

        {!primaryLoaded && <ImageLoader />}

        <img
          src={productImages[0]}
          alt={name}
          className={`w-full aspect-square object-cover ${!primaryLoaded ? "opacity-0" : ""}`}
          onLoad={() => setPrimaryLoaded(true)}
        />
      </div>
      <div className="border-t border-text-secondary pt-2">
        <span className="text-gray-600 text-xs">{brand}</span>
        <p className="text-sm text-background font-semibold">{name}</p>
      </div>
      <h3 className="text-brand font-heading text-base font-bold">
        {formatPrice(price)}
      </h3>

      <div className="bg-black text-white px-2 py-1 rounded text-center group-hover:bg-brand duration-200">
        VER MAS
      </div>
    </Link>
  );
}
