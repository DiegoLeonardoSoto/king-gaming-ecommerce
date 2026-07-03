import CategoryRibbon from "@/components/CategoryRibbon";
import FeaturedProductCard from "@/components/product/FeaturedProductCard";
import FeaturedProductCardSkeleton from "@/components/product/FeaturedProductCardSkeleton";
import ContentContainer from "@/layout/ContentContainer";
import { IconRocket } from "@tabler/icons-react";
import { IconShieldCheck } from "@tabler/icons-react";
import { IconArrowNarrowRight } from "@tabler/icons-react";
import { IconCoin } from "@tabler/icons-react";
import { IconHeadset } from "@tabler/icons-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { useFetchProducts } from "@/hooks/useFetchProducts";

export default function Home() {
  const {
    state: { products, loading, error },
  } = useFetchProducts({ limit: 3 });

  return (
    <div className="bg-background text-white">
      <section className="relative  w-full h-screen flex justify-center items-center">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-0 right-0 w-3/4 h-full object-cover"
          type="video/mp4"
        >
          <source src="/assets/hero-2.mp4" type="video/mp4" />
        </video>

        <div className="inset-0 absolute bg-linear-to-r from-background from-30% via-transparent via-70% to-transparent "></div>

        <ContentContainer>
          <div className="flex flex-col gap-3 w-xl z-30">
            <h1 className="font-heading text-8xl text-white font-bold">
              Convertite{" "}
              <span className="uppercase text-9xl">
                {" "}
                en <span className="text-brand">rey </span>{" "}
              </span>
            </h1>
            <p className="font-body text-xl">
              Descubrí teclados, mouse, auriculares y accesorios diseñados para
              dominar cada partida y destacar en tu setup.
            </p>
            <Link
              to="/products"
              className="font-heading text-xl bg-brand text-white w-80 text-center p-4 mt-10 rounded-md flex justify-center items-center gap-6 hover:scale-105 transition-all duration-200"
            >
              VER CATALOGO
              <IconArrowNarrowRight stroke={2} />
            </Link>
          </div>
        </ContentContainer>
      </section>

      <section className="relative  w-full py-25  flex justify-center items-center bg-white">
        <ContentContainer>
          <div className="flex flex-col w-full">
            <div className="flex flex-col gap-1 text-black">
              <h2 className="font-heading uppercase text-4xl font-bold">
                novedades
              </h2>
              <p className="flex items-center gap-2">
                <span className="w-8 h-0.5 bg-black block" /> nuestros ultimos
                productos
              </p>
            </div>

            {loading && (
              <div className="flex flex-col md:flex-row gap-6 w-full z-30 mt-20">
                <FeaturedProductCardSkeleton />
                <FeaturedProductCardSkeleton />
                <FeaturedProductCardSkeleton />
              </div>
            )}

            {error && <p className="text-danger text-center mt-20">{error}</p>}

            {!loading && !error && products && (
              <div className="flex flex-col md:flex-row gap-6 w-full z-30 mt-20">
                {products?.slice(0, 3).map((product) => (
                  <FeaturedProductCard key={product.id} {...product} />
                ))}
              </div>
            )}

            {!loading && !error && products?.length == 0 && (
              <p className="text-danger text-center mt-20">
                No hay productos disponibles.
              </p>
            )}

            <Link
              to="/products"
              className="font-heading uppercase text-xl bg-background text-white mx-auto w-96 text-center p-4 mt-20 rounded-md flex justify-center items-center gap-6 hover:bg-brand transition-all duration-200"
            >
              Ver todos los productos
              <IconArrowNarrowRight stroke={2} />
            </Link>
          </div>
        </ContentContainer>
      </section>

      <section>
        <ContentContainer>
          <div className="flex flex-col gap-20 w-full py-25">
            <div>
              <h2 className="font-heading uppercase text-4xl font-bold">
                Categorias
              </h2>
              <p className="flex items-center gap-2">
                <span className="w-8 h-0.5 bg-white block" /> Tenemos todo lo
                que necesitas
              </p>
            </div>
            <CategoryRibbon />
          </div>
        </ContentContainer>
      </section>

      <section className="bg-white text-black py-25">
        <ContentContainer>
          <div className="flex flex-col w-full gap-20">
            <div>
              <h2 className="font-heading uppercase text-4xl font-bold">
                Por que comprar con nosotros?
              </h2>
              <p className="flex items-center gap-2">
                <span className="w-8 h-0.5 bg-background block" /> por que miles
                nos eligen?
              </p>
            </div>

            <motion.div
              className="flex gap-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.15 } },
              }}
            >
              {[
                {
                  icon: IconRocket,
                  title: "Envíos rápidos y seguros",
                  desc: "Recibí tus productos en tiempo récord y con seguimiento en cada etapa del envío. Nos aseguramos de que tu compra llegue en perfectas condiciones, lista para disfrutar.",
                },
                {
                  icon: IconShieldCheck,
                  title: "Garantía y respaldo",
                  desc: "Todos nuestros productos cuentan con garantía oficial. Si surge algún inconveniente, nuestro equipo está disponible para ayudarte de manera rápida y sencilla.",
                },
                {
                  icon: IconCoin,
                  title: "Los mejores precios gamer",
                  desc: "Trabajamos directamente con distribuidores y marcas reconocidas para ofrecerte precios competitivos, promociones exclusivas y la mejor relación calidad-precio.",
                },
                {
                  icon: IconHeadset,
                  title: "Atención especializada",
                  desc: "Somos apasionados del gaming y la tecnología. Te asesoramos para que elijas el periférico, componente o setup ideal según tus necesidades y presupuesto.",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <motion.div
                  key={title}
                  className="flex flex-col gap-5 bg-surface rounded-md p-5"
                  variants={{
                    hidden: { opacity: 0, y: 24 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.5, ease: "easeOut" },
                    },
                  }}
                >
                  <div className="bg-brand/30 p-4 rounded-xl w-16 h-16 grid place-items-center">
                    <Icon className="text-brand w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold">{title}</h4>
                  <p className="text-background/60">{desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </ContentContainer>
      </section>
    </div>
  );
}
