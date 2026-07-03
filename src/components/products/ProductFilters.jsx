import Dropdown from "@/components/ui/Dropdown";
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

      <label className="flex items-center gap-2 bg-surface text-background rounded-md py-6 px-10 shrink-0 cursor-pointer">
        <input
          type="checkbox"
          checked={activeFilters.freeShipping === "true"}
          onChange={(e) => {
            if (e.target.checked) {
              setFilter("freeShipping", null, true);
            } else {
              clearFilter("freeShipping", null);
            }
          }}
          className="appearance-none w-4 h-4 rounded border border-text-secondary bg-white checked:bg-brand checked:border-brand cursor-pointer transition-colors duration-150 relative after:absolute after:inset-0 after:bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22white%22 stroke-width=%223%22><polyline points=%2220 6 9 17 4 12%22/></svg>')] after:bg-size-[12px] after:bg-center after:bg-no-repeat after:opacity-0 checked:after:opacity-100"
        />
        <span className="text-sm font-heading uppercase">Envíos gratis</span>
      </label>

      <label className="flex items-center gap-2 bg-surface text-background rounded-md py-6 px-10 shrink-0 cursor-pointer">
        <input
          type="checkbox"
          checked={activeFilters.buyerProtection === "true"}
          onChange={(e) => {
            if (e.target.checked) {
              setFilter("buyerProtection", null, true);
            } else {
              clearFilter("buyerProtection", null);
            }
          }}
          className="appearance-none w-4 h-4 rounded border border-text-secondary bg-white checked:bg-brand checked:border-brand cursor-pointer transition-colors duration-150 relative after:absolute after:inset-0 after:bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22white%22 stroke-width=%223%22><polyline points=%2220 6 9 17 4 12%22/></svg>')] after:bg-size-[12px] after:bg-center after:bg-no-repeat after:opacity-0 checked:after:opacity-100"
        />
        <span className="text-sm font-heading uppercase">Compra protegida</span>
      </label>
    </div>
  );
}
