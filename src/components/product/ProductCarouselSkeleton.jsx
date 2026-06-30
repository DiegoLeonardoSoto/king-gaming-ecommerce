export default function ProductCarouselSkeleton() {
  return (
    <div className="flex gap-4">
      {/* Columna de thumbnails */}
      <div className="w-20 shrink-0 overflow-hidden h-96 flex flex-col gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className={`border-2 p-1 shrink-0 ${
              i === 0 ? "border-background" : "border-text-secondary"
            }`}
          >
            <div className="shimmer aspect-square w-full" />
          </div>
        ))}
      </div>

      {/* Imagen principal */}
      <div className="shimmer flex-1 h-96 rounded-md" />
    </div>
  );
}
