import { useState } from "react";
import { Link } from "react-router-dom";
import { IconShieldCheck, IconTruckDelivery, IconStarFilled } from "@tabler/icons-react";
import { formatPrice } from "@/utilities/formatPrice";
import ImageLoader from "@/components/ui/ImageLoader";

export default function FeaturedProductCard({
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

      <div className="absolute top-4 left-4">
        <div className="flex items-center gap-1 bg-brand text-white px-2 py-1 rounded-md text-xs font-heading uppercase">
          <IconStarFilled size={12} />
          Novedad
        </div>
      </div>

      <div className="relative mix-blend-multiply group">
        {productImages[1] && (
          <img
            src={productImages[1]}
            alt={name}
            className="absolute w-full top-0 left-0 h-80 object-cover z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          />
        )}

        {!primaryLoaded && <ImageLoader />}

        <img
          src={productImages[0]}
          alt={name}
          className={`w-fit m-auto h-80 object-cover ${!primaryLoaded ? "opacity-0" : ""}`}
          onLoad={() => setPrimaryLoaded(true)}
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
