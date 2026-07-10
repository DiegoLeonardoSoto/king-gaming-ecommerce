import { useCounter } from "@/hooks/useCounter";
import { IconMinus, IconPlus } from "@tabler/icons-react";

export default function ItemCount({
  value,
  onChange,
  max,
  min = 1,
  disabled = false,
}) {
  const { atMin, atMax, decrement, increment, displayValue } = useCounter({
    value,
    onChange,
    max,
    min,
    disabled,
  });

  return (
    <div
      className={`flex-1 inline-flex w-36 items-center border-2 border-background rounded-sm justify-between gap-0 ${
        disabled ? "opacity-40" : ""
      }`}
    >
      <button
        onClick={decrement}
        disabled={disabled || atMin}
        className="grid place-items-center text-background hover:text-brand hover:cursor-pointer transition-colors flex-1 p-2 disabled:opacity-30 disabled:cursor-not-allowed"
      >
        <IconMinus stroke={2} />
      </button>
      <span className="border-x-2 grid place-items-center border-background flex-2">
        <span className="font-heading text-lg text-background px-4">
          {displayValue}
        </span>
      </span>
      <button
        onClick={increment}
        disabled={disabled || atMax}
        className="grid place-items-center text-background hover:text-brand hover:cursor-pointer transition-colors flex-1 p-2 disabled:opacity-30 disabled:cursor-not-allowed"
      >
        <IconPlus stroke={2} />
      </button>
    </div>
  );
}
