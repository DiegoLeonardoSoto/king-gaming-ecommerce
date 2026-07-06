import { Link } from "react-router-dom";
import { IconX } from "@tabler/icons-react";
import NavLinks from "./NavLinks";

export default function MobileSidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 md:hidden ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Sidebar panel */}
      <div
        className={`fixed top-0 left-0 h-full w-full bg-white z-50 shadow-xl transition-transform duration-300 ease-out md:hidden overflow-y-auto ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-4 border-b border-default">
          <Link to="/" onClick={onClose}>
            <img
              src="/assets/logo-color.svg"
              className="w-32"
              alt="King Gaming"
            />
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-base hover:bg-neutral-secondary-soft transition-colors cursor-pointer"
            aria-label="Cerrar menú"
          >
            <IconX stroke={2} />
          </button>
        </div>

        <nav>
          <NavLinks />
        </nav>
      </div>
    </>
  );
}
