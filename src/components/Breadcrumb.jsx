import { useBreadcrumb } from "@/hooks/useBreadcrumb";
import ContentContainer from "@/layout/ContentContainer";
import { Link } from "react-router-dom";

export default function Breadcrumb() {
  const { links } = useBreadcrumb();

  if (!links) return null;

  return (
    <div className="hidden md:block">
      <ContentContainer>
        <ul className="flex gap-2 text-text-secondary">
        {links.map(({ label, path }, index) => {
          if (!label) return null;

          return path ? (
            <li key={index} className="flex gap-2">
              <Link
                className="hover:text-brand transition-all duration-200"
                to={path}
              >
                {label}
              </Link>
              {index !== links.length - 1 && <span>{">"}</span>}
            </li>
          ) : (
            <li key={index}>{label}</li>
          );
        })}
      </ul>
      </ContentContainer>
    </div>
  );
}
