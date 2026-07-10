import Dropdown from "@/components/ui/Dropdown";
import Checkbox from "@/components/ui/Checkbox";
import { IconFilter, IconFilterOff } from "@tabler/icons-react";
import { categoryFilter, priceFilter, orderByFilter } from "@/data/filters";
import { getLabelFromFilter } from "@/utilities/getLabelFromFilter";

export default function ProductFilters({
  activeFilters,
  setFilter,
  clearFilter,
  clearAllFilters,
}) {
  const selectedCategory = getLabelFromFilter(categoryFilter, activeFilters);
  const selectedPrice = getLabelFromFilter(priceFilter, activeFilters);
  const selectedOrder = getLabelFromFilter(orderByFilter, activeFilters);

  const hasFilters = Object.keys(activeFilters).length > 0;

  const handleClear = () => {
    clearAllFilters();
  };

  return (
    <div className="flex flex-col md:flex-row md:items-center gap-4 mt-8 mb-6">
      {!hasFilters ? (
        <div className="flex items-center gap-2 bg-background text-white rounded-md py-6 px-10 shrink-0">
          <IconFilter size={18} />
          <span className="text-sm font-heading uppercase">Filtrar por</span>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleClear}
          className="flex items-center gap-2 bg-danger text-white rounded-md py-6 px-10 shrink-0 cursor-pointer font-heading uppercase text-sm hover:bg-danger/80 transition-colors duration-150"
        >
          <IconFilterOff size={18} />
          <span>Limpiar filtros</span>
        </button>
      )}

      <Dropdown
        filter={categoryFilter}
        selected={selectedCategory}
        setFilter={setFilter}
        clearFilter={clearFilter}
      />

      <Dropdown
        filter={priceFilter}
        selected={selectedPrice}
        setFilter={setFilter}
        clearFilter={clearFilter}
      />

      <Dropdown
        filter={orderByFilter}
        selected={selectedOrder}
        setFilter={setFilter}
        clearFilter={clearFilter}
      />

      <Checkbox
        checked={activeFilters.freeShipping === "true"}
        onChange={(e) => {
          if (e.target.checked) {
            setFilter("freeShipping", null, true);
          } else {
            clearFilter("freeShipping", null);
          }
        }}
        label="Envíos gratis"
        className="bg-surface rounded-md py-6 px-10 shrink-0"
        labelClassName="font-heading uppercase"
      />

      <Checkbox
        checked={activeFilters.protectedPurchase === "true"}
        onChange={(e) => {
          if (e.target.checked) {
            setFilter("protectedPurchase", null, true);
          } else {
            clearFilter("protectedPurchase", null);
          }
        }}
        label="Compra protegida"
        className="bg-surface rounded-md py-6 px-10 shrink-0"
        labelClassName="font-heading uppercase"
      />
    </div>
  );
}
