import ItemList from "@/components/item/ItemList";
import ItemSkeleton from "@/components/item/ItemSkeleton";
import { useFetchProducts } from "@/hooks/useFetchProducts";
import ContentContainer from "@/layout/ContentContainer";
import ProductFilters from "@/components/products/ProductFilters";
import ProductFacets from "@/components/products/ProductFacets";
import FilterWidget from "@/components/products/FilterWidget";
import { useFilters } from "@/hooks/useFilters";
import { useBrandsFacet } from "@/hooks/useBrandsFacet";
import { useColorsFacet } from "@/hooks/useColorsFacet";
import { usePagination } from "@/hooks/usePagination";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";

const ITEMS_PER_PAGE = 8;
const ITEMS_PER_PAGE_MOBILE = 4;

export default function ItemListContainer() {
  const filters = useFilters();

  const {
    state: { products, loading, error },
  } = useFetchProducts({ filters: filters.activeFilters });

  const { filteredProducts, isBrandChecked, toggleBrand, brands } =
    useBrandsFacet(products);

  const { colors } = useColorsFacet(filteredProducts);
  const isMobile = useMediaQuery("(max-width: 767px)");
  const itemsPerPage = isMobile ? ITEMS_PER_PAGE_MOBILE : ITEMS_PER_PAGE;
  const { currentItems, currentPage, pages, nextPage, prevPage } =
    usePagination(filteredProducts, itemsPerPage);

  const emptySlots = itemsPerPage - currentItems.length;
  const isFirstPage = currentPage === 1;
  const isLastPage = currentPage === pages.length;

  return (
    <ContentContainer>
      <div className="w-full">
        <h2 className="font-heading uppercase text-4xl font-bold">productos</h2>
        <p className="flex items-center gap-2">
          <span className="w-8 h-0.5 bg-background block" /> la mejor calidad
        </p>
      </div>

      <FilterWidget
        {...filters}
        brands={brands}
        isBrandChecked={isBrandChecked}
        toggleBrand={toggleBrand}
        colors={colors}
      />

      <div className="hidden md:block">
        <ProductFilters {...filters} />
      </div>

      <div className="flex gap-6 w-full">
        <ProductFacets
          brands={brands}
          isBrandChecked={isBrandChecked}
          onBrandsSelect={toggleBrand}
          colors={colors}
        />

        <div className="flex-1 flex flex-col gap-6">
          {/* ── Grid de productos ── */}
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {loading &&
              Array.from({ length: itemsPerPage }).map((_, i) => (
                <ItemSkeleton key={i} />
              ))}

            {error && (
              <p className="text-danger text-center col-span-full mt-10">
                {error}
              </p>
            )}

            {!loading && !error && (
              <ItemList products={currentItems} />
            )}

            {/* Placeholders que replican la estructura de la card para mantener altura de grilla */}
            {!loading && !error && emptySlots > 0 && filteredProducts?.length > 0 &&
              Array.from({ length: emptySlots }).map((_, i) => (
                <div
                  key={`empty-slot-${i}`}
                  className="flex flex-col gap-1 p-2.5 rounded-md invisible"
                  aria-hidden="true"
                >
                  <div className="aspect-square w-full" />
                  <div className="border-t border-transparent pt-2">
                    <span className="text-xs">&nbsp;</span>
                    <p className="text-sm font-semibold">&nbsp;</p>
                  </div>
                  <h3 className="font-heading text-base font-bold">&nbsp;</h3>
                  <div className="px-2 py-1 rounded text-center">&nbsp;</div>
                </div>
              ))}

            {!loading && !error && filteredProducts?.length === 0 && (
              <p className="text-text-secondary text-center col-span-full mt-10">
                No hay productos disponibles.
              </p>
            )}
          </section>

          {/* ── Paginación ── */}
          {!loading && !error && pages.length > 1 && (
            <nav
              className="flex justify-center items-center gap-2"
              aria-label="Paginación de productos"
            >
              <button
                onClick={prevPage}
                disabled={isFirstPage}
                className="p-2 rounded-md bg-surface text-background hover:bg-brand hover:text-white transition-colors duration-200 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-surface disabled:hover:text-background"
                aria-label="Página anterior"
              >
                <IconChevronLeft stroke={2} size={20} />
              </button>

              {pages.map(({ number, onClick }) => (
                <button
                  key={number}
                  onClick={onClick}
                  className={`min-w-9 h-9 px-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                    number === currentPage
                      ? "bg-brand text-white shadow-sm"
                      : "bg-surface text-background hover:bg-brand/20"
                  }`}
                  aria-label={`Ir a página ${number}`}
                  aria-current={number === currentPage ? "page" : undefined}
                >
                  {number}
                </button>
              ))}

              <button
                onClick={nextPage}
                disabled={isLastPage}
                className="p-2 rounded-md bg-surface text-background hover:bg-brand hover:text-white transition-colors duration-200 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-surface disabled:hover:text-background"
                aria-label="Página siguiente"
              >
                <IconChevronRight stroke={2} size={20} />
              </button>
            </nav>
          )}
        </div>
      </div>
    </ContentContainer>
  );
}
