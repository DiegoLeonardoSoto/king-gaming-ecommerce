import { Link } from "react-router-dom";
import {
  IconShieldCheck,
  IconTruckDelivery,
  IconHeadset,
  IconDeviceGamepad2,
} from "@tabler/icons-react";
import ContentContainer from "@/layout/ContentContainer";
import ButtonLink from "@/components/ui/ButtonLink";

const values = [
  {
    icon: IconDeviceGamepad2,
    title: "Pasión gamer",
    desc: "No solo vendemos periféricos. Los usamos, los probamos, los exigimos. Cada producto que llega a nuestras manos pasa por el filtro de jugadores reales.",
  },
  {
    icon: IconShieldCheck,
    title: "Compra protegida",
    desc: "Todos nuestros productos tienen garantía oficial y protección de compra. Si algo sale mal, lo resolvemos sin vueltas.",
  },
  {
    icon: IconTruckDelivery,
    title: "Envíos rápidos",
    desc: "Despachamos en el día. Recibí tu equipo en tiempo récord con seguimiento puerta a puerta. Porque esperar mata la racha.",
  },
  {
    icon: IconHeadset,
    title: "Soporte que entiende",
    desc: "Nuestro equipo de soporte está formado por gente que juega. Te ayudamos en tu idioma, sin scripts, sin vueltas.",
  },
];

export default function About() {
  return (
    <ContentContainer>
      {/* Hero */}
      <section className="w-full mb-20">
        <h1 className="font-heading text-3xl md:text-4xl font-bold uppercase text-background mb-6">
          Sobre King Gaming
        </h1>
        <div className="bg-white border border-surface rounded-md p-8 md:p-12">
          <p className="text-text-secondary text-lg leading-relaxed max-w-3xl font-body">
            Nacimos en 2020, en plena pandemia, cuando el gaming dejó de ser un
            hobby para convertirse en la forma en que millones de personas se
            conectaron con el mundo. Empezamos con una tienda chica y un sueño
            grande: traer los mejores periféricos gaming a precios justos, con
            envío rápido y atención que realmente entienda de qué estás hablando.
          </p>
          <p className="text-text-secondary text-lg leading-relaxed max-w-3xl font-body mt-4">
            Hoy somos un equipo de 15 personas — jugadores, builders,
            entusiastas del hardware — que comparten una misma obsesión: que
            cada cliente reciba exactamente lo que necesita para jugar mejor.
          </p>
        </div>
      </section>

      {/* Valores */}
      <section className="w-full mb-20">
        <h2 className="font-heading text-2xl font-bold uppercase text-background mb-8">
          Lo que nos mueve
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {values.map((v) => (
            <div
              key={v.title}
              className="bg-white border border-surface rounded-md p-6 flex gap-4"
            >
              <v.icon
                size={32}
                stroke={1.5}
                className="text-brand shrink-0 mt-0.5"
              />
              <div>
                <h3 className="font-heading font-semibold uppercase text-background mb-2">
                  {v.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed font-body">
                  {v.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="w-full mb-20">
        <div className="bg-background rounded-md p-8 md:p-12 text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-bold uppercase text-white mb-4">
            ¿Listo para subir de nivel?
          </h2>
          <p className="text-text-secondary text-lg mb-8 font-body max-w-xl mx-auto">
            Explorá nuestro catálogo y encontrá el gear que te va a llevar al
            siguiente rank.
          </p>
          <ButtonLink to="/products">Ver productos</ButtonLink>
        </div>
      </section>
    </ContentContainer>
  );
}
