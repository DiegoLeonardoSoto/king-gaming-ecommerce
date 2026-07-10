import { useState, useRef } from "react";
import ImageLoader from "@/components/ui/ImageLoader";

export default function ItemCarousel({ images, name }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadedImages, setLoadedImages] = useState({});
  const [loadedThumbs, setLoadedThumbs] = useState({});
  const thumbnailRefs = useRef([]);

  if (!images?.length) return null;

  const handleImageLoad = (index) => {
    setLoadedImages((prev) => ({ ...prev, [index]: true }));
  };

  const handleThumbLoad = (index) => {
    setLoadedThumbs((prev) => ({ ...prev, [index]: true }));
  };

  const handleThumbnailEnter = (index) => {
    setActiveIndex(index);
    thumbnailRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  };

  return (
    <div className="flex flex-col md:flex-row gap-4 md:relative">
      {/* ── Tira de thumbnails ── */}
      <div className="w-full justify-between md:justify-start md:absolute md:top-0 md:left-0 md:w-[10%] md:h-full shrink-0 overflow-x-auto md:overflow-y-auto flex flex-row md:flex-col gap-2 md:gap-4 scrollbar-none [&::-webkit-scrollbar]:hidden order-2 md:order-1">
        {images.map((image, index) => (
          <div
            key={index}
            ref={(el) => (thumbnailRefs.current[index] = el)}
            onMouseEnter={() => handleThumbnailEnter(index)}
            onClick={() => handleThumbnailEnter(index)}
            className={`relative border-2 p-1 shrink-0 cursor-pointer transition-all duration-200 w-12 md:w-auto ${
              index === activeIndex
                ? "border-background opacity-100"
                : "border-text-secondary opacity-50 hover:opacity-80"
            }`}
          >
            {!loadedThumbs[index] && <ImageLoader size={20} />}
            <img
              src={image}
              alt={`${name} — vista ${index + 1}`}
              onLoad={() => handleThumbLoad(index)}
              className={`w-12 md:w-full aspect-square object-cover ${!loadedThumbs[index] ? "opacity-0" : ""}`}
            />
          </div>
        ))}
      </div>

      {/* Espaciador — solo desktop */}
      <div className="hidden md:block w-[10%] shrink-0 pointer-events-none"></div>

      {/* ── Imagen principal ── */}
      <div className="relative w-full md:w-[90%] overflow-hidden rounded-md order-1 md:order-2">
        {/* Imagen invisible en flujo: dicta la altura del contenedor */}
        <img
          src={images[0]}
          alt=""
          className="w-full h-auto invisible"
        />

        {/* Spinner mientras carga la imagen activa */}
        {!loadedImages[activeIndex] && <ImageLoader />}

        {/* Imágenes apiladas con fade */}
        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`${name} — vista ${index + 1}`}
            onLoad={() => handleImageLoad(index)}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
              index === activeIndex && loadedImages[index]
                ? "opacity-100 z-10"
                : "opacity-0 z-0"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
