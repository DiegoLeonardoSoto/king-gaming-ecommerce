import { useMemo } from "react";
import { useLocation } from "react-router-dom";

const dictionaryPath = {
  products: "Productos",
  profile: "Perfil",
  about: "Sobre nosotros",
  cart: "Carrito",
  checkout: "Checkout",
};

export function useBreadcrumb() {
  const { pathname } = useLocation();

  const links = useMemo(() => {
    if(pathname === "/") return null;
    const breadcrumbs = pathname.split("/").filter(Boolean);

    const links = [{ label: "Inicio", path: "/" }];

    let linkBreadcrumbs = "";

    for (let i = 0; i < breadcrumbs.length; i++) {
      if (i < breadcrumbs.length - 1) {
        linkBreadcrumbs += `/${breadcrumbs[i]}`;
        const label = dictionaryPath[breadcrumbs[i]];
        if (label) {
          links.push({
            label,
            path: linkBreadcrumbs,
          });
        }
      } else {
        let label = dictionaryPath[breadcrumbs[i]] || breadcrumbs[i];

        // Reemplazar IDs de Firebase en la confirmación por texto legible
        if (
          breadcrumbs[i - 1] === "checkout" &&
          !dictionaryPath[breadcrumbs[i]]
        ) {
          label = "Confirmación";
        }

        links.push({ label, path: null });
      }
    }

    return links

  }, [pathname] )



  return {
    links,
  };
}
