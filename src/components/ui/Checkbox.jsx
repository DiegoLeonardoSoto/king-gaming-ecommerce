import { IconSquareCheck, IconSquareCheckFilled } from "@tabler/icons-react";

export default function Checkbox({
  checked = false,
  onChange,
  label,
  labelClassName = "",
  disabled = false,
  className = "",
  ...props
}) {
  return (
    <label
      className={`inline-flex items-center gap-2 cursor-pointer select-none ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      } ${className}`}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        className="sr-only"
        {...props}
      />
      {checked ? (
        <IconSquareCheckFilled
          className="text-brand shrink-0"
          size={20}
        />
      ) : (
        <IconSquareCheck
          className="text-text-secondary shrink-0"
          stroke={2}
          size={20}
        />
      )}
      {label && (
        <span className={`text-sm text-background ${labelClassName}`}>{label}</span>
      )}
    </label>
  );
}
