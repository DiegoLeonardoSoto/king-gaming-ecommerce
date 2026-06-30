import { useState } from "react";
import { Link } from "react-router-dom";

const categories = [
  {
    title: "Teclados",
    subtitle: "Mecánicos, ópticos y más",
    image: "/assets/keyboard.svg",
    to: "/products/keyboards",
  },
  {
    title: "Mouse",
    subtitle: "Precisión y velocidad",
    image: "/assets/mouse.svg",
    to: "/products/mouse",
  },
  {
    title: "Auriculares",
    subtitle: "Sonido envolvente",
    image: "/assets/headphones.svg",
    to: "/products/headphones",
  },
  {
    title: "Pads",
    subtitle: "Deslizá sin límites",
    image: "/assets/pads.svg",
    to: "/products/pads",
  },
  {
    title: "Switches",
    subtitle: "Personalizá tu experiencia",
    image: "/assets/switches.svg",
    to: "/products/switches",
  },
  {
    title: "Joysticks",
    subtitle: "Control total",
    image: "/assets/joystick.svg",
    to: "/products/joysticks",
  },
];

export default function CategoryRibbon() {
  const [hovered, setHovered] = useState(0);

  return (
    <div className="flex w-full h-120 gap-3">
      {categories.map((cat, i) => {
        const isHovered = hovered === i;

        return (
          <Link
            key={cat.to}
            to={cat.to}
            onMouseEnter={() => setHovered(i)}
            className={`
              relative min-w-0 overflow-hidden rounded-lg
              transition-all duration-500 ease-out
              ${isHovered ? "flex-4 bg-brand" : "flex-[0.6] bg-surface/30"}
            `}
          >
            {/* ── Imagen: absolute, grande, escondida → centrada en hover ── */}
            <img
              src={cat.image}
              alt=""
              className={`
                absolute w-120
                transition-all duration-500 ease-out
                ${
                  isHovered
                    ? "opacity-100 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                    : "opacity-0 -top-20 -right-20"
                }
              `}
            />

            {/* ── Texto vertical: visible solo comprimido ── */}
            <span
              className={`
                absolute top-4 left-1/2 -translate-x-1/2
                font-heading uppercase tracking-widest text-sm
                [writing-mode:vertical-rl]
                transition-all duration-300
                ${isHovered ? "opacity-0" : "opacity-100 text-white/60"}
              `}
            >
              {cat.title}
            </span>

            {/* ── Línea decorativa: crece de 0 a w-16 ── */}
            <span
              className={`
                absolute top-4 left-4
                block h-0.5 bg-white
                transition-all duration-1000 ease-out
                ${isHovered ? "w-16 opacity-100 delay-150" : "w-0 opacity-0"}
              `}
            />

            {/* ── Texto horizontal: hover, esquina inferior izquierda ── */}
            <div
              className={`
                absolute bottom-4 left-4
                transition-all duration-300
                ${isHovered ? "opacity-100 delay-150" : "opacity-0"}
              `}
            >
              <span className="block font-heading uppercase text-xl text-white">
                {cat.title}
              </span>
              <span className="block text-sm text-white/60 mt-0.5">
                {cat.subtitle}
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
