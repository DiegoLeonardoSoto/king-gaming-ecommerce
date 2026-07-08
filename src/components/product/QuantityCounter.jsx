import { IconMinus, IconPlus } from "@tabler/icons-react";

export default function QuantityCounter({
  value,
  onChange,
  max,
  min = 1,
  disabled = false,
}) {
  const atMin = value <= min;
  const atMax = max != null && value >= max;

  return (
    <div
      className={`flex-1 inline-flex w-36 items-center border-2 border-background rounded-sm justify-between gap-0 ${
        disabled ? "opacity-40" : ""
      }`}
    >
      <button
        onClick={() => onChange(value - 1)}
        disabled={disabled || atMin}
        className="grid place-items-center text-background hover:text-brand hover:cursor-pointer transition-colors flex-1 p-2 disabled:opacity-30 disabled:cursor-not-allowed"
      >
        <IconMinus stroke={2} />
      </button>
      <span className="border-x-2 grid place-items-center border-background flex-2">
        <span className="font-heading text-lg text-background px-4">
          {disabled ? 0 : value}
        </span>
      </span>
      <button
        onClick={() => onChange(value + 1)}
        disabled={disabled || atMax}
        className="grid place-items-center text-background hover:text-brand hover:cursor-pointer transition-colors flex-1 p-2 disabled:opacity-30 disabled:cursor-not-allowed"
      >
        <IconPlus stroke={2} />
      </button>
    </div>
  );
}
