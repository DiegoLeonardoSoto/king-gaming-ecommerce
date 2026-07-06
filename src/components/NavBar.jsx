import ContentContainer from "../layout/ContentContainer";
import NavBarMobile from "./navbar/NavBarMobile";
import NavBarDesktop from "./navbar/NavBarDesktop";

export default function NavBar() {
  return (
    <nav className="bg-white text-background font-heading flex items-center justify-between fixed top-0 left-0 right-0 z-50 shadow-md h-24">
      <ContentContainer>
        <NavBarMobile />
        <NavBarDesktop />
      </ContentContainer>
    </nav>
  );
}
