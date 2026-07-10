import { Link } from "react-router-dom";
import { IconChevronRight } from "@tabler/icons-react";
import categories from "@/data/categories";

export default function NavLinksDesktop() {
  return (
    <ul className="flex items-center space-x-8 font-medium">
      <li>
        <Link to="/">
          <img
            src="/assets/logo-color.svg"
            className="w-39.5"
            alt="King Gaming"
          />
        </Link>
      </li>

      {/* Dropdown Productos */}
      <li className="relative group">
        <Link
          to="/products"
          className="flex items-center gap-1 text-text-secondary group-hover:text-background transition-colors"
        >
          PRODUCTOS
          <IconChevronRight
            size={16}
            stroke={2}
            className="transition-transform duration-200 group-hover:rotate-90"
          />
        </Link>

        <ul className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-text-secondary/20 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
          <li>
            <Link
              to="/products"
              className="block uppercase px-4 py-2 text-sm text-text-secondary hover:bg-background hover:text-white rounded-sm transition-colors font-body"
            >
              Ver todos
            </Link>
          </li>
          {categories.map((cat) => (
            <li key={cat.id}>
              <Link
                to={`/products?category=${cat.id}`}
                className="block uppercase px-4 py-2 text-sm text-text-secondary hover:bg-background hover:text-white rounded-sm transition-colors font-body"
              >
                {cat.label}
              </Link>
            </li>
          ))}
        </ul>
      </li>

      <li>
        <Link
          to="/about"
          className="text-text-secondary hover:text-background transition-colors"
        >
          SOBRE NOSOTROS
        </Link>
      </li>
    </ul>
  );
}
