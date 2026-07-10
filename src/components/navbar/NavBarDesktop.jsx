import NavLinksDesktop from "./NavLinksDesktop";
import UserMenu from "./UserMenu";
import CartWidget from "./CartWidget";

export default function NavBarDesktop() {
  return (
    <>
      <div className="hidden md:flex md:items-center md:w-auto md:order-1">
        <NavLinksDesktop />
      </div>

      <div className="hidden md:flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
        <div className="flex gap-3">
          <UserMenu />
          <CartWidget />
        </div>
      </div>
    </>
  );
}
