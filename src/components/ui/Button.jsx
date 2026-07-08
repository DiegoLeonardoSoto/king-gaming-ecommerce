import { buttonBase, buttonVariants } from "./buttonStyles";

export default function Button({
  variant = "primary",
  fullWidth = false,
  className = "",
  children,
  ...props
}) {
  return (
    <button
      className={`${buttonBase} ${buttonVariants[variant]} ${fullWidth ? "w-full" : ""} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
