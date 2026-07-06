import { Link } from "react-router-dom";

export default function NavLinks() {
  return (
    <ul className="flex flex-col p-4 mt-4 font-medium border border-default rounded-base bg-neutral-secondary-soft md:space-x-8 md:flex-row md:mt-0 md:border-0 md:bg-neutral-primary md:p-0">
      <li className="hidden md:flex md:items-center md:justify-center">
        <Link to="/">
          <img
            src="/assets/logo-color.svg"
            className="w-39.5"
            alt="King Gaming"
          />
        </Link>
      </li>
      <li className="flex items-center justify-center">
        <Link
          to="/products"
          className="block py-2 px-3 rounded-sm md:bg-transparent md:text-fg-brand md:p-0"
          aria-current="page"
        >
          PRODUCTOS
        </Link>
      </li>
      <li className="flex items-center justify-center">
        <Link
          to="/about"
          className="block py-2 px-3 rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0"
        >
          SOBRE NOSOTROS
        </Link>
      </li>
    </ul>
  );
}
