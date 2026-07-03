import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

export function useFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const setFilter = (name, filterKeys, value) => {
    const keys = filterKeys ?? name;
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);

      [].concat(keys).forEach((key) => next.delete(key));

      if (typeof value === "object" && value !== null) {
        Object.entries(value).forEach(([key, val]) => next.set(key, val));
      } else {
        next.set(name, value);
      }

      return next;
    });
  };

  const clearFilter = (name, filterKeys) => {
    const keys = filterKeys ?? name;
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      [].concat(keys).forEach((key) => next.delete(key));
      return next;
    });
  };

  const clearAllFilters = () => {
    setSearchParams({});
  };

  const activeFilters = useMemo(
    () => Object.fromEntries(searchParams),
    [searchParams],
  );

  return {
    activeFilters,
    setFilter,
    clearFilter,
    clearAllFilters,
  };
}
