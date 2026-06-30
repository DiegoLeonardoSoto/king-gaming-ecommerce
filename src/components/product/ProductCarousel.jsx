import { useState, useRef } from "react";

export default function ProductCarousel({ images, name }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const thumbnailRefs = useRef([]);

  if (!images?.length) return null;

  const handleThumbnailEnter = (index) => {
    setActiveIndex(index);
    thumbnailRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  };

  return (
    <div className="flex gap-4 relative">
      {/* ── Tira de thumbnails ── */}
      <div className="absolute top-0 left-0 w-[10%] h-full shrink-0 overflow-y-auto flex flex-col gap-4 scrollbar-none [&::-webkit-scrollbar]:hidden">
        {images.map((image, index) => (
          <div
            key={index}
            ref={(el) => (thumbnailRefs.current[index] = el)}
            onMouseEnter={() => handleThumbnailEnter(index)}
            className={`border-2 p-1 shrink-0 cursor-pointer transition-all duration-200 ${
              index === activeIndex
                ? "border-background opacity-100"
                : "border-text-secondary opacity-50 hover:opacity-80"
            }`}
          >
            <img
              src={image}
              alt={`${name} — vista ${index + 1}`}
              className="w-full aspect-square object-cover"
            />
          </div>
        ))}
      </div>

      <div className="w-[10%] shrink-0 pointer-events-none"></div>

      {/* ── Imagen principal con fade ── */}
      <div className="relative w-[90%] overflow-hidden rounded-md">
        {/* Imagen invisible en flujo: dicta la altura del contenedor */}
        <img
          src={images[0]}
          alt=""
          className="w-full h-auto invisible"
        />

        {/* Imágenes apiladas con fade */}
        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`${name} — vista ${index + 1}`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
              index === activeIndex ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
