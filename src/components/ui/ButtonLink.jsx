import { Link } from "react-router-dom";
import { buttonBase, buttonVariants } from "./buttonStyles";

export default function ButtonLink({
  variant = "primary",
  fullWidth = false,
  className = "",
  to,
  children,
  ...props
}) {
  return (
    <Link
      to={to}
      className={`${buttonBase} ${buttonVariants[variant]} ${fullWidth ? "w-full" : ""} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}
