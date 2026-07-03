export default function ProductCardSkeleton() {
  return (
    <div className="flex flex-col gap-1 bg-surface p-2.5 rounded-md flex-1 relative">
      {/* Badges placeholder */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 z-30">
        <div className="shimmer w-9 h-9 rounded-sm" />
        <div className="shimmer w-9 h-9 rounded-sm" />
      </div>

      {/* Image placeholder */}
      <div className="relative w-full">
        <img
          src="/assets/ghost-ultimate-01.webp"
          alt=""
          className="w-full aspect-square object-cover opacity-0"
        />
        <div className="shimmer absolute inset-0 rounded-md" />
      </div>

      {/* Divider */}
      <div className="border-t border-text-secondary pt-2 flex flex-col gap-1">
        {/* Brand */}
        <div className="shimmer h-3 w-16 rounded" />
        {/* Title */}
        <div className="shimmer h-3.5 w-36 rounded" />
      </div>

      {/* Price */}
      <div className="shimmer h-4 w-24 rounded" />

      {/* CTA button */}
      <div className="shimmer h-8 w-full rounded" />
    </div>
  );
}
