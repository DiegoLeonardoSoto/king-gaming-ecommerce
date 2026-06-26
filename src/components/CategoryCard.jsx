import { Link } from "react-router-dom";

export default function CategoryCard({ title, image, to }) {
  return (
    <Link
      to={to}
      className="relative bg-text-secondary w-104 h-96 mr-5 overflow-hidden rounded-xl
                 hover:bg-brand transition-all duration-200 group flex-[0_0_auto]"
    >
      <img
        src={image}
        alt=""
        className="w-80 absolute -top-20 -right-20 grayscale
                   group-hover:grayscale-0 group-hover:top-0 group-hover:right-0
                   duration-200"
      />
      <span
        className="bottom-4 left-4 absolute text-xl uppercase font-heading
                       hidden group-hover:block"
      >
        {title}
      </span>
    </Link>
  );
}
