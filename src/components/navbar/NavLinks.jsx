import { Link } from "react-router-dom";
import { IconChevronRight } from "@tabler/icons-react";
import categories from "@/data/categories";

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

      {/* Dropdown Productos */}
      <li className="flex items-center justify-center relative group">
        <Link
          to="/products"
          className="flex items-center gap-1 py-2 px-3 rounded-sm md:bg-transparent md:text-text-secondary md:group-hover:text-background md:p-0 transition-colors"
        >
          PRODUCTOS
          <IconChevronRight
            size={16}
            stroke={2}
            className="hidden md:inline transition-transform duration-200 group-hover:rotate-90"
          />
        </Link>

        <ul className="md:absolute md:top-full md:left-0 md:mt-2 md:w-48 md:bg-white md:rounded-lg md:shadow-lg md:border md:border-text-secondary/20 md:z-50 md:opacity-0 md:invisible md:group-hover:opacity-100 md:group-hover:visible md:transition-all md:duration-200 md:py-2 pl-4 md:pl-0 space-y-0.5 md:space-y-0">
          <li>
            <Link
              to="/products"
              className="block px-4 py-2 text-sm text-text-secondary hover:bg-brand hover:text-white rounded-md mx-1 transition-colors font-body"
            >
              Ver todos
            </Link>
          </li>
          {categories.map((cat) => (
            <li key={cat.id}>
              <Link
                to={`/products?category=${cat.id}`}
                className="block px-4 py-2 text-sm text-text-secondary hover:bg-brand hover:text-white rounded-md mx-1 transition-colors font-body"
              >
                {cat.label}
              </Link>
            </li>
          ))}
        </ul>
      </li>

      <li className="flex items-center justify-center">
        <Link
          to="/about"
          className="block py-2 px-3 rounded text-text-secondary hover:text-background md:hover:bg-transparent md:border-0 md:p-0 transition-colors"
        >
          SOBRE NOSOTROS
        </Link>
      </li>
    </ul>
  );
}
