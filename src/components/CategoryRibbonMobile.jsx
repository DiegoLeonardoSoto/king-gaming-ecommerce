import { Link } from "react-router-dom";
import { motion } from "motion/react";
import sharedCategories from "@/data/categories";

const categoryExtras = {
  keyboard: {
    subtitle: "Mecánicos, ópticos y más",
    image: "/assets/keyboard.svg",
  },
  mouse: {
    subtitle: "Precisión y velocidad",
    image: "/assets/mouse.svg",
  },
  headphones: {
    subtitle: "Sonido envolvente",
    image: "/assets/headphones.svg",
  },
  pad: {
    subtitle: "Deslizá sin límites",
    image: "/assets/pads.svg",
  },
  switch: {
    subtitle: "Personalizá tu experiencia",
    image: "/assets/switches.svg",
  },
  joystick: {
    subtitle: "Control total",
    image: "/assets/joystick.svg",
  },
};

const categories = sharedCategories.map(({ id, label }) => ({
  title: label,
  to: `/products?category=${id}`,
  ...categoryExtras[id],
}));

export default function CategoryRibbonMobile() {
  return (
    <div className="flex flex-col md:hidden w-full gap-6">
      {categories.map((cat, i) => {

        return (
          <motion.div
            key={cat.to}
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.3, delay: i * 0.10, ease: "easeOut" }}
          >
            <Link
              to={cat.to}
              className={`
                relative min-w-0 overflow-hidden rounded-lg
                transition-all duration-500 ease-out h-44 flex-1 bg-brand block
              `}
            >
            {/* ── Imagen: absolute, grande, escondida → centrada en hover ── */}
            <img
              src={cat.image}
              alt=""
              className={`
                absolute w-70 transition-all duration-500 ease-out opacity-100 top-1/2 left-11/12 -translate-x-1/2 -translate-y-1/2
              `}
            />

            {/* ── Línea decorativa: crece de 0 a w-16 ── */}
            <span
              className={`
                absolute top-4 left-4
                block h-0.5 bg-white
                transition-all duration-1000 ease-out
                w-16 opacity-100
              `}
            />

            {/* ── Texto horizontal: hover, esquina inferior izquierda ── */}
            <div
              className={`
                absolute bottom-4 left-4
                transition-all duration-300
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
          </motion.div>
        );
      })}
    </div>
  );
}
