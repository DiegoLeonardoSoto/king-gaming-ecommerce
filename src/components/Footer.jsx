import { Link } from "react-router-dom";
import {
  IconBrandDiscord,
  IconBrandInstagram,
  IconBrandYoutube,
  IconBrandTiktok,
  IconBrandTwitch,
  IconMail,
  IconPhone,
  IconMapPin,
} from "@tabler/icons-react";
import ContentContainer from "../layout/ContentContainer";

const navLinks = [
  { label: "Productos", to: "/products" },
  { label: "Sobre Nosotros", to: "/about" },
  { label: "Perfil", to: "/profile" },
];

const categories = [
  { label: "Teclados", to: "/products" },
  { label: "Mouse", to: "/products" },
  { label: "Auriculares", to: "/products" },
  { label: "Mousepads", to: "/products" },
  { label: "Switches", to: "/products" },
];

const supportLinks = [
  { label: "Contacto", to: "/about" },
  { label: "Envíos", to: "/about" },
  { label: "Garantía", to: "/about" },
  { label: "Preguntas Frecuentes", to: "/about" },
];

const socialLinks = [
  {
    label: "Discord",
    href: "https://discord.com",
    Icon: IconBrandDiscord,
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    Icon: IconBrandInstagram,
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    Icon: IconBrandYoutube,
  },
  {
    label: "TikTok",
    href: "https://tiktok.com",
    Icon: IconBrandTiktok,
  },
  {
    label: "Twitch",
    href: "https://twitch.tv",
    Icon: IconBrandTwitch,
  },
];

function FooterSection({ title, children }) {
  return (
    <div className="flex flex-col gap-4">
      <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-white/70">
        {title}
      </h4>
      {children}
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-background border-t border-white/10 pt-16 pb-8">
      <ContentContainer>
        {/* ── Top Grid ── */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="flex flex-col gap-5 lg:col-span-2">
            <Link to="/">
              <img
                src="/assets/logo-white.svg"
                className="h-20"
                alt="King Gaming"
              />
            </Link>
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="rounded-full p-2.5 bg-white/5 text-text-secondary hover:bg-brand hover:text-white transition-all duration-200"
                >
                  <Icon size={20} stroke={1.5} />
                </a>
              ))}
            </div>

            <p className="text-text-secondary text-sm leading-relaxed max-w-sm">
              Equipamiento gamer premium. Teclados, mouse, auriculares y
              accesorios para dominar cada partida y destacar en tu setup.
            </p>
            {/* Contact info */}
            <div className="flex flex-col gap-2 text-text-secondary text-sm">
              <span className="flex items-center gap-2">
                <IconMail size={16} className="text-brand shrink-0" />
                contacto@kinggaming.com
              </span>
              <span className="flex items-center gap-2">
                <IconPhone size={16} className="text-brand shrink-0" />
                +54 11 1234-5678
              </span>
              <span className="flex items-center gap-2">
                <IconMapPin size={16} className="text-brand shrink-0" />
                Buenos Aires, Argentina
              </span>
            </div>
          </div>

          {/* Navegación */}
          <FooterSection title="Navegación">
            <ul className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-text-secondary text-sm hover:text-brand transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </FooterSection>

          {/* Categorías */}
          <FooterSection title="Categorías">
            <ul className="flex flex-col gap-2">
              {categories.map((cat) => (
                <li key={cat.label}>
                  <Link
                    to={cat.to}
                    className="text-text-secondary text-sm hover:text-brand transition-colors duration-200"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </FooterSection>

          {/* Soporte */}
          <FooterSection title="Ayuda">
            <ul className="flex flex-col gap-2">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-text-secondary text-sm hover:text-brand transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </FooterSection>
        </div>

        {/* ── Bottom Bar ── */}
        <div className="flex flex-col w-full items-center md:justify-between">
          {/* ── Divider ── */}
          <hr className="border-white border-t w-full my-5" />
          {/* Copyright */}
          <p className="text-text-secondary text-sm text-center md:text-right">
            &copy; {new Date().getFullYear()} King Gaming. Todos los derechos
            reservados.
          </p>
        </div>
      </ContentContainer>
    </footer>
  );
}
