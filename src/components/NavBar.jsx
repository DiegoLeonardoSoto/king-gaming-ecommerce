import { Link } from "react-router-dom";
import { IconShoppingCart } from "@tabler/icons-react";
import { IconUser } from "@tabler/icons-react";
import { IconMenu2 } from "@tabler/icons-react";
import { IconX } from "@tabler/icons-react";
import { IconUserOff } from "@tabler/icons-react";
import ContentContainer from "../layout/ContentContainer";

import { useCart } from "@/contexts/cartContext";

export default function NavBar() {
  const { isOpen, openCart, quantityCart } = useCart();
  const isLoggedIn = false;

  return (
    <nav className="bg-white text-background font-heading flex items-center justify-between fixed top-0 left-0 right-0 z-50 shadow-md h-24">
      <ContentContainer>
        {/* mobile view */}
        <div className="flex md:hidden justify-between items-center w-full">
          <button
            type="button"
            className={`inline-flex hover:bg-surface transition-all duration-200 hover:cursor-pointer items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary`}
            aria-expanded="false"
            onClick={() => openCart()}
          >
            <span className="sr-only">Open main menu</span>
            {isOpen ? <IconX stroke={2} /> : <IconMenu2 stroke={2} />}
          </button>

          <Link to="/">
            <img
              src="/assets/logo-color.svg"
              className="w-[9.875rem]"
              alt="King Gaming"
            />
          </Link>

          <button
            className="relative rounded-full p-2 hover:bg-brand hover:text-white transition-all duration-200 hover:cursor-pointer"
            type="button"
          >
            <IconShoppingCart />
            <div className="absolute text-xs font-body grid place-items-center w-7 h-6 -top-1 -right-2 bg-red-500 text-white rounded-full z-50">
              3
            </div>
          </button>
        </div>

        {/* desktop view */}
        <div
          className={`items-center justify-between ${isOpen ? "block" : "hidden"} w-full md:flex md:w-auto md:order-1 `}
        >
          <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium border border-default rounded-base bg-neutral-secondary-soft md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-neutral-primary">
            <li className=" hidden md:flex md:items-center md:justify-center">
              <Link to="/">
                <img
                  src="/assets/logo-color.svg"
                  className="w-[9.875rem]"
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
                className="block py-2 px-3 rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent"
              >
                SOBRE NOSOTROS
              </Link>
            </li>
          </ul>
        </div>

        <div className="hidden md:flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
          <div className="flex gap-3">
            <Link
              className=" rounded-full p-2 hover:bg-brand hover:text-white transition-all duration-200"
              to="/profile"
            >
              {isLoggedIn ? <IconUser /> : <IconUserOff />}
            </Link>
            <button
              className="relative rounded-full p-2 hover:bg-brand hover:text-white transition-all duration-200 hover:cursor-pointer"
              type="button"
              onClick={() => {
                openCart();
              }}
            >
              <IconShoppingCart />

              {quantityCart > 0 && (
                <div className="absolute text-xs font-body grid place-items-center w-7 h-6 -top-1 -right-2 bg-red-500 text-white rounded-full z-50">
                  {quantityCart}
                </div>
              )}
            </button>
          </div>
        </div>
      </ContentContainer>
    </nav>
  );
}
