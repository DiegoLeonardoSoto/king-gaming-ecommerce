import { useLocation } from "react-router-dom";

const dictionaryPath = {
  products: "Productos",
  profile: "Perfil",
  about: "Sobre nosotros",
  checkout: "Pago",
};

export function useBreadcrum() {
  const { pathname } = useLocation();
  if (pathname === "/") return { links: null };

  const breadcrumbs = pathname.split("/").filter(Boolean);

  const links = [{ label: "Inicio", path: "/" }];

  let linkBreadcrumbs = "";

  for (let i = 0; i < breadcrumbs.length; i++) {
    if (i < breadcrumbs.length - 1) {
      linkBreadcrumbs += `/${breadcrumbs[i]}`;
      links.push({
        label: dictionaryPath[breadcrumbs[i]],
        path: linkBreadcrumbs,
      });
    } else {
      links.push({
        label: dictionaryPath[breadcrumbs[i]] || breadcrumbs[i],
        path: null,
      });
    }
  }

  return {
    links,
  };
}
