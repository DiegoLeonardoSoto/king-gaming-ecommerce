import { useState, useRef, useEffect } from "react";
import { IconChevronDown } from "@tabler/icons-react";

export default function Dropdown({
  filter,
  selected,
  setFilter,
  clearFilter,
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const { label, options } = filter;

  const onSelectItem = (option) => {
    setOpen(false);
    if (option.value === null) {
      clearFilter(filter.name, filter.keys);
    } else {
      setFilter(filter.name, filter.keys, option.value);
    }
  };

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const display = selected || label;
  const showDivider = options[0]?.value === null && options.length > 1;

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`flex items-center gap-2 rounded-md py-6 px-10 cursor-pointer font-heading uppercase text-sm transition-colors duration-150 w-full ${
          open
            ? "bg-brand text-white"
            : "bg-surface text-background hover:bg-brand hover:text-white"
        }`}
      >
        <span>{display}</span>
        <IconChevronDown
          size={16}
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <ul className="absolute top-full left-0 mt-2 w-full bg-white text-background rounded-md shadow-lg border border-text-secondary/20 z-50 overflow-hidden">
          {options.map((option, i) => (
            <li key={option.label}>
              {showDivider && i === 1 && (
                <hr className="border-text-secondary/30 mx-10" />
              )}
              <button
                type="button"
                onClick={() => onSelectItem(option)}
                className={`w-full text-left px-10 py-3 font-heading uppercase text-sm cursor-pointer transition-colors duration-100 hover:bg-brand hover:text-white ${
                  option.label === selected
                    ? "bg-brand text-white"
                    : "text-background"
                }`}
              >
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
