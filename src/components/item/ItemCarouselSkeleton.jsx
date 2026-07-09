export default function ItemCarouselSkeleton() {
  return (
    <div className="flex gap-4 relative">
      {/* Columna de thumbnails */}
      <div className="w-[10%] h-full shrink-0 flex flex-col gap-4 overflow-hidden">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className={`border-2 p-1 shrink-0 ${
              i === 0 ? "border-background" : "border-text-secondary"
            }`}
          >
            <div className="shimmer aspect-square w-15.5" />
          </div>
        ))}
      </div>

      {/* Imagen principal */}
      <div className=" w-[90%] overflow-hidden rounded-md">
        <div className="shimmer rounded-md w-162.5 aspect-square" />
      </div>
    </div>
  );
}
