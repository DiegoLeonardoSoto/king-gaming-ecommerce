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
        className="inline-flex items-center justify-center p-2 w-10 h-10 rounded-md text-sm hover:bg-surface hover:cursor-pointer transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brand"
        onClick={() => setSidebarOpen(true)}
        aria-label="Abrir menú"
      >
        <IconMenu2 stroke={2} />
      </button>

      <Link to="/">
        <img
          src="/assets/logo-color.svg"
          className="w-32"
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
