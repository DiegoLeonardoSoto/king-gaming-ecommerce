import useEmblaCarousel from "embla-carousel-react";
import { useState, useEffect } from "react";
import CategoryCard from "./CategoryCard";
import WheelGesturesPlugin from "embla-carousel-wheel-gestures";

// Datos de cada categoría: título, imagen SVG y ruta de destino
const categories = [
  {
    title: "Teclados",
    image: "/assets/keyboard.svg",
    to: "/products/keyboards",
  },
  { title: "Mouse", image: "/assets/mouse.svg", to: "/products/mouse" },
  {
    title: "Auriculares",
    image: "/assets/headphones.svg",
    to: "/products/headphones",
  },
  { title: "Pads", image: "/assets/pads.svg", to: "/products/pads" },
  {
    title: "Switches",
    image: "/assets/switches.svg",
    to: "/products/switches",
  },
  {
    title: "Joysticks",
    image: "/assets/joystick.svg",
    to: "/products/joysticks",
  },
];

export default function CategoryCarousel() {
  const [scrollProgress, setScrollProgress] = useState(10);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      dragFree: true,
      containScroll: "trimSnaps",
    },
    [WheelGesturesPlugin({ forceWheelAxis: "y" })],
  );

  useEffect(() => {
    if (!emblaApi) return;
    const update = () => setScrollProgress(emblaApi.scrollProgress() * 100);
    emblaApi.on("scroll", update);
    return () => emblaApi.off("scroll", update);
  }, [emblaApi]);

  // ── Render ──
  return (
    // wrapper: captura el wheel en toda la sección (cards + gaps + barra)
    <div className="flex flex-col gap-3 w-full">
      {/* viewport de Embla: lo que se ve, el resto queda oculto */}
      <div className="overflow-hidden" ref={emblaRef}>
        {/* container flex: las slides en fila con separación */}
        <div className="flex  touch-pan-y touch-pinch-zoom ">
          {categories.map((cat) => (
            <CategoryCard key={cat.to} {...cat} />
          ))}
        </div>
      </div>

      {/* barra de progreso: track semitransparente + thumb blanco */}
      <div className="h-1 shrink-0 w-full bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-white rounded-full"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </div>
  );
}
