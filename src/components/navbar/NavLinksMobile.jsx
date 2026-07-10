import { useState } from "react";
import { Link } from "react-router-dom";
import { IconPlus, IconMinus } from "@tabler/icons-react";
import categories from "@/data/categories";

export default function NavLinksMobile({ onClose }) {
  const [productsOpen, setProductsOpen] = useState(false);

  const handleLinkClick = () => {
    setProductsOpen(false);
    onClose();
  };

  return (
    <ul className="flex flex-col font-medium rounded-md">
      {/* Productos — expandible */}
      <li>
        <button
          type="button"
          onClick={() => setProductsOpen((prev) => !prev)}
          className={`${productsOpen ? 'bg-background text-white' : 'bg-white text-text-secondary'  }  flex justify-between items-center p-4 w-full cursor-pointer hover:text-brand transition-colors duration-200`}
        >
          <span>PRODUCTOS</span>
          {productsOpen ? (
            <IconMinus size={16} stroke={2} />
          ) : (
            <IconPlus size={16} stroke={2} />
          )}
        </button>

        <div
          className={`grid transition-all duration-200 ease-in-out ${
            productsOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden min-h-0">
            <ul className="pl-4 space-y-0.5 ">
              <li>
                <Link
                  to="/products"
                  onClick={handleLinkClick}
                  className="uppercase block px-4 py-4 text-sm text-background hover:bg-brand hover:text-white rounded-md transition-colors font-body"
                >
                  Ver todos
                </Link>
              </li>
              <hr />
              {categories.map((cat, index) => (
                <li key={cat.id}>
                  <Link
                    to={`/products?category=${cat.id}`}
                    onClick={handleLinkClick}
                    className="uppercase block px-4 py-4 text-sm text-background hover:bg-brand hover:text-white rounded-md transition-colors font-body"
                  >
                    {cat.label}
                  </Link>

                 {index !== categories.length - 1 && <hr />} </li>
              ))}
            </ul>
          </div>
        </div>
      </li>
      <hr />
      <li>
        <Link
          to="/about"
          onClick={handleLinkClick}
          className="block p-4 text-background md:text-text-secondary hover:text-background transition-colors"
        >
          SOBRE NOSOTROS
        </Link>
      </li>
    </ul>
  );
}
