export default function ProductCardSkeleton() {
  return (
    <div className="flex flex-col gap-2 bg-surface p-4 rounded-md flex-1 relative">
      {/* Badges placeholder */}
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <div className="shimmer w-9 h-9 rounded-sm" />
        <div className="shimmer w-9 h-9 rounded-sm" />
      </div>

      {/* Image placeholder */}
      <div className="shimmer w-full h-80 rounded-md" />

      {/* Divider */}
      <div className="border-t border-text-secondary pt-6 flex flex-col gap-2">
        {/* Brand */}
        <div className="shimmer h-4 w-20 rounded" />
        {/* Title */}
        <div className="shimmer h-7 w-48 rounded" />
      </div>

      {/* Price */}
      <div className="shimmer h-8 w-28 rounded" />

      {/* CTA button */}
      <div className="shimmer h-10 w-full rounded" />
    </div>
  );
}
