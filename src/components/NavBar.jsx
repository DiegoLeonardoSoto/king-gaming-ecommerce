import NavBarDesktop from "./navbar/NavBarDesktop";
import NavBarMobile from "./navbar/NavBarMobile";

export default function NavBar() {
  return (
    <nav className="bg-white text-background font-heading fixed top-0 left-0 right-0 z-50 shadow-md h-16 md:h-24">
      <div className="max-w-7xl w-full mx-auto flex items-center justify-between h-full px-4">
        <NavBarMobile />
        <NavBarDesktop />
      </div>
    </nav>
  );
}
