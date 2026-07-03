export const getLabelFromFilter = (filterConfig, activeFilters) => {
  const option = filterConfig.options.find((opt) => {
    if (opt.value === null) return false;
    if (typeof opt.value === "object") {
      const urlMin = activeFilters.min ? Number(activeFilters.min) : undefined;
      const urlMax = activeFilters.max ? Number(activeFilters.max) : undefined;
      return opt.value.min === urlMin && opt.value.max === urlMax;
    }
    return activeFilters[filterConfig.name] === opt.value;
  });
  return option?.label ?? null;
};
