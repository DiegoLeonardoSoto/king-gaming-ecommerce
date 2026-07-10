import { useCounter } from "@/hooks/useCounter";
import { IconMinus, IconPlus } from "@tabler/icons-react";

export default function QuantityStepper({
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
    <div className="inline-flex items-center gap-1">
      <button
        type="button"
        onClick={decrement}
        disabled={disabled || atMin}
        className="w-6 h-6 rounded-full grid place-items-center bg-surface text-text-secondary hover:bg-background hover:text-white hover:cursor-pointer transition-colors disabled:bg-transparent disabled:cursor-not-allowed"
        aria-label="Reducir cantidad"
      >
        <IconMinus size={14} stroke={2} />
      </button>

      <span className="font-heading text-sm text-text-secondary w-5 text-center tabular-nums">
        {displayValue}
      </span>

      <button
        type="button"
        onClick={increment}
        disabled={disabled || atMax}
        className="w-6 h-6 rounded-full grid place-items-center bg-surface text-text-secondary hover:bg-background hover:text-white hover:cursor-pointer transition-colors disabled:bg-transparent disabled:cursor-not-allowed"
        aria-label="Aumentar cantidad"
      >
        <IconPlus size={14} stroke={2} />
      </button>
    </div>
  );
}
