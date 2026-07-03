import ProductCard from "@/components/product/ProductCard";
import ProductCardSkeleton from "@/components/product/ProductCardSkeleton";
import { useFetchProducts } from "@/hooks/useFetchProducts";
import ContentContainer from "@/layout/ContentContainer";
import ProductFilters from "@/components/products/ProductFilters";
import ProductFacets from "@/components/products/ProductFacets";
import { useFilters } from "@/hooks/useFilters";
import { useBrandsFacet } from "@/hooks/useBrandsFacet";
import { useColorsFacet } from "@/hooks/useColorsFacet";

export default function Products() {
  const filters = useFilters();

  const {
    state: { products, loading, error },
  } = useFetchProducts({ filters: filters.activeFilters });

  const { filteredProducts, isBrandChecked, toggleBrand, brands } =
    useBrandsFacet(products);

  const { colors } = useColorsFacet(filteredProducts);

  return (
    <ContentContainer>
      <div className="w-full">
        <h2 className="font-heading uppercase text-4xl font-bold">productos</h2>
        <p className="flex items-center gap-2">
          <span className="w-8 h-0.5 bg-background block" /> la mejor calidad
        </p>
      </div>

      <ProductFilters {...filters} />

      <div className="flex gap-6">
        <ProductFacets
          brands={brands}
          isBrandChecked={isBrandChecked}
          onBrandsSelect={toggleBrand}
          colors={colors}
        />

        {/* ── Grid de productos ── */}
        <section className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {loading &&
            Array.from({ length: 8 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}

          {error && (
            <p className="text-danger text-center col-span-full mt-10">
              {error}
            </p>
          )}

          {!loading &&
            !error &&
            products &&
            filteredProducts?.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}

          {!loading && !error && filteredProducts?.length === 0 && (
            <p className="text-text-secondary text-center col-span-full mt-10">
              No hay productos disponibles.
            </p>
          )}
        </section>
      </div>
    </ContentContainer>
  );
}
