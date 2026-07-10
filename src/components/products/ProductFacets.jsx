import Checkbox from "@/components/ui/Checkbox";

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
              <Checkbox
                checked={isBrandChecked(brand)}
                onChange={(e) => onBrandsSelect(brand, e.target.checked)}
                label={brand}
                className="group"
                labelClassName="group-hover:text-brand transition-colors duration-150"
              />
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
