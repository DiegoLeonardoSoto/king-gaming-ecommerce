import { useState } from "react";
import { Link } from "react-router-dom";
import { IconMenu2 } from "@tabler/icons-react";
import CartWidget from "./CartWidget";
import MobileSidebar from "./MobileSidebar";

export default function NavBarMobile() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex md:hidden justify-between items-center w-full">
      <button
        type="button"
        className="inline-flex hover:bg-surface transition-all duration-200 hover:cursor-pointer items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary"
        onClick={() => setSidebarOpen(true)}
        aria-label="Abrir menú"
      >
        <IconMenu2 stroke={2} />
      </button>

      <Link to="/">
        <img
          src="/assets/logo-color.svg"
          className="w-39.5"
          alt="King Gaming"
        />
      </Link>

      <CartWidget />

      <MobileSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
    </div>
  );
}
