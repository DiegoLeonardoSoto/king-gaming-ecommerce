import { useState } from "react";
import { IconFilter, IconX } from "@tabler/icons-react";
import Dropdown from "@/components/ui/Dropdown";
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
              <label className="flex items-center gap-2 cursor-pointer py-2">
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
                <span className="text-sm text-background">Envíos gratis</span>
              </label>

              {/* ── Compra protegida ── */}
              <label className="flex items-center gap-2 cursor-pointer py-2">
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
                <span className="text-sm text-background">Compra protegida</span>
              </label>

              <hr className="border-text-secondary/20" />

              {/* ── Marcas ── */}
              <h3 className="font-heading uppercase text-sm text-background/60">
                Marca
              </h3>
              <ul className="flex flex-col gap-2">
                {brands.map((brand) => (
                  <li key={brand}>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isBrandChecked(brand)}
                        onChange={(e) => toggleBrand(brand, e.target.checked)}
                        className="appearance-none w-4 h-4 rounded border border-text-secondary bg-white checked:bg-brand checked:border-brand cursor-pointer transition-colors duration-150 relative after:absolute after:inset-0 after:bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22white%22 stroke-width=%223%22><polyline points=%2220 6 9 17 4 12%22/></svg>')] after:bg-size-[12px] after:bg-center after:bg-no-repeat after:opacity-0 checked:after:opacity-100"
                      />
                      <span className="text-sm text-background">{brand}</span>
                    </label>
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
