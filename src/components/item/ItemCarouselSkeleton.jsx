export default function ItemCarouselSkeleton() {
  return (
    <div className="flex flex-col md:flex-row gap-4 md:relative">
      {/* ── Tira de thumbnails — row en mobile, columna en desktop ── */}
      <div className="w-full justify-between md:justify-start md:absolute md:top-0 md:left-0 md:w-[10%] md:h-full shrink-0 overflow-x-auto md:overflow-y-auto flex flex-row md:flex-col gap-2 md:gap-4 scrollbar-none [&::-webkit-scrollbar]:hidden order-2 md:order-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className={`border-2 p-1 shrink-0 w-12 aspect-square md:w-auto ${
              i === 0 ? "border-background" : "border-text-secondary"
            }`}
          >
            <div className="shimmer w-full aspect-square " />
          </div>
        ))}
      </div>

      {/* ── Espaciador — solo desktop ── */}
      <div className="hidden md:block w-[10%] shrink-0 pointer-events-none" />

      {/* ── Imagen principal — mismo patrón que el carrusel real:
          placeholder invisible dicta altura, shimmer en absolute encima ── */}
      <div className="relative w-full md:w-auto overflow-hidden rounded-md order-1 md:order-2">
        <div className="w-full md:w-162.5 aspect-square invisible" />
        <div className="absolute inset-0 shimmer rounded-md" />
      </div>
    </div>
  );
}
