import { useState } from "react";
import { IconFilter, IconX } from "@tabler/icons-react";
import Dropdown from "@/components/ui/Dropdown";
import Checkbox from "@/components/ui/Checkbox";
import { categoryFilter, priceFilter, orderByFilter } from "@/data/filters";
import { getLabelFromFilter } from "@/utilities/getLabelFromFilter";

export default function FilterWidget({
  activeFilters,
  setFilter,
  clearFilter,
  clearAllFilters,
  brands,
  isBrandChecked,
  toggleBrand,
  colors,
}) {
  const [open, setOpen] = useState(false);

  const selectedCategory = getLabelFromFilter(categoryFilter, activeFilters);
  const selectedPrice = getLabelFromFilter(priceFilter, activeFilters);
  const selectedOrder = getLabelFromFilter(orderByFilter, activeFilters);
  const hasFilters = Object.keys(activeFilters).length > 0;

  return (
    <>
      {/* ── Botón toggle ── */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="md:hidden mb-5 flex items-center gap-2 bg-background text-white rounded-md py-3 px-6 shrink-0 cursor-pointer font-heading uppercase text-sm hover:bg-brand transition-colors"
      >
        <IconFilter size={18} />
        <span>Filtros</span>
        {hasFilters && (
          <span className="bg-brand text-white text-xs w-5 h-5 rounded-full grid place-items-center">
            {Object.keys(activeFilters).length}
          </span>
        )}
      </button>

      {/* ── Overlay + Panel ── */}
      {open && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-50 md:hidden"
            onClick={() => setOpen(false)}
          />

          <aside className="fixed top-0 right-0 h-full w-full max-w-sm bg-white z-50 shadow-xl md:hidden overflow-y-auto">
            <div className="flex justify-between items-center p-4 border-b border-text-secondary/20">
              <h2 className="font-heading uppercase font-semibold text-background">
                Filtros
              </h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-2 rounded-md hover:bg-surface transition-colors cursor-pointer"
              >
                <IconX stroke={2} />
              </button>
            </div>

            <div className="p-4 flex flex-col gap-4">
              {/* ── Limpiar filtros ── */}
              {hasFilters && (
                <button
                  type="button"
                  onClick={() => {
                    clearAllFilters();
                    setOpen(false);
                  }}
                  className="w-full py-2 bg-danger text-white rounded-md font-heading uppercase text-sm cursor-pointer hover:bg-danger/80 transition-colors"
                >
                  Limpiar filtros
                </button>
              )}

              {/* ── Dropdowns ── */}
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

              {/* ── Envío gratis ── */}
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
              />

              {/* ── Compra protegida ── */}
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
              />

              <hr className="border-text-secondary/20" />

              {/* ── Marcas ── */}
              <h3 className="font-heading uppercase text-sm text-background/60">
                Marca
              </h3>
              <ul className="flex flex-col gap-2">
                {brands.map((brand) => (
                  <li key={brand}>
                    <Checkbox
                      checked={isBrandChecked(brand)}
                      onChange={(e) => toggleBrand(brand, e.target.checked)}
                      label={brand}
                    />
                  </li>
                ))}
              </ul>

              <hr className="border-text-secondary/20" />

              {/* ── Colores ── */}
              <h3 className="font-heading uppercase text-sm text-background/60">
                Color
              </h3>
              <ul className="flex flex-col gap-2">
                {colors.map(({ name, hex, count }) => (
                  <li key={name} className="flex items-center gap-2">
                    <span
                      className="w-4 h-4 rounded-full border border-text-secondary shrink-0"
                      style={{ backgroundColor: hex }}
                    />
                    <span className="text-sm text-background">{name}</span>
                    <span className="text-xs text-text-secondary">({count})</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
