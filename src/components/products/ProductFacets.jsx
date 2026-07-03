export default function ProductFacets({
  isBrandChecked,
  onBrandsSelect,
  brands,
  colors,
}) {
  return (
    <aside className="w-52 shrink-0 hidden md:block">
      <div className="sticky top-24">
        <h3 className="font-heading uppercase text-sm text-background/60 mb-3">
          Marca
        </h3>
        <ul className="flex flex-col gap-2">
          {brands.map((brand) => (
            <li key={brand}>
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={isBrandChecked(brand)}
                  onChange={(e) => onBrandsSelect(brand, e.target.checked)}
                  className="appearance-none w-4 h-4 rounded border border-text-secondary bg-surface checked:bg-brand checked:border-brand cursor-pointer transition-colors duration-150 relative after:absolute after:inset-0 after:bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22white%22 stroke-width=%223%22><polyline points=%2220 6 9 17 4 12%22/></svg>')] after:bg-size-[12px] after:bg-center after:bg-no-repeat after:opacity-0 checked:after:opacity-100"
                />
                <span className="text-sm text-background group-hover:text-brand transition-colors duration-150">
                  {brand}
                </span>
              </label>
            </li>
          ))}
        </ul>

        <hr className="my-4 border-text-secondary" />

        <h3 className="font-heading uppercase text-sm text-background/60 mb-3">
          Color
        </h3>
        <ul className="flex flex-col gap-2">
          {colors.map(({ name, hex, count }) => (
            <li key={name} className="flex items-center justify-start gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="w-4 h-4 rounded-full border border-text-secondary shrink-0"
                  style={{ backgroundColor: hex }}
                />
                <span className="text-sm text-background">
                  {name}
                </span>
              </div>
              <span className="text-xs text-background">({count})</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
