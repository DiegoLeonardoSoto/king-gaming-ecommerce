import ContentContainer from "@/layout/ContentContainer";
import ProductCarouselSkeleton from "@/components/product/ProductCarouselSkeleton";

export default function ProductDetailSkeleton() {
  return (
    <div className="my-26 flex flex-col items-center">
      {/* ── Hero section: carrusel + info ── */}
      <section className="w-full">
        <ContentContainer>
          <div className="flex w-full gap-4">
            {/* Carrusel */}
            <div className="flex-[1.5]">
              <ProductCarouselSkeleton />
            </div>

            {/* Info del producto */}
            <div className="flex-1 flex flex-col gap-4">
              {/* Brand */}
              <div className="shimmer h-4 w-24 rounded" />

              {/* Name */}
              <div className="shimmer h-8 w-56 rounded" />

              {/* Price */}
              <div className="shimmer h-12 w-40 rounded" />

              {/* Badges */}
              <div className="flex gap-4 mt-4">
                <div className="shimmer h-10 w-36 rounded-sm" />
                <div className="shimmer h-10 w-40 rounded-sm" />
              </div>

              {/* Color swatches */}
              <div className="mt-6">
                <div className="shimmer h-4 w-12 rounded mb-2" />
                <div className="flex gap-4">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="shimmer w-10 h-10 rounded-full" />
                  ))}
                </div>
              </div>

              {/* Quantity + CTA */}
              <div className="flex flex-col mt-6 gap-2">
                <div className="shimmer h-4 w-20 rounded" />
                <div className="flex gap-5">
                  <div className="shimmer h-12 w-36 rounded-sm flex-1" />
                  <div className="shimmer h-12 flex-1 rounded-md" />
                </div>
              </div>

              <hr className="my-4 text-surface" />

              {/* Accordion sections */}
              <div className="flex flex-col w-full border-2 border-background">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div
                    key={i}
                    className={`flex flex-col ${i > 0 ? "border-t-2" : ""}`}
                  >
                    <div className="flex justify-between items-center p-2">
                      <div className="shimmer h-5 w-44 rounded" />
                      <div className="shimmer w-5 h-5 rounded" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ContentContainer>
      </section>

      <hr className="my-8 w-full text-surface" />

      {/* ── Description section ── */}
      <section className="w-full">
        <ContentContainer>
          <div className="w-full">
            {Array.from({ length: 2 }).map((_, i) => (
              <div className="pb-4" key={i}>
                <div className="shimmer h-6 w-48 rounded mb-2" />
                <div className="flex flex-col gap-1">
                  <div className="shimmer h-4 w-full rounded" />
                  <div className="shimmer h-4 w-5/6 rounded" />
                  <div className="shimmer h-4 w-3/4 rounded" />
                </div>
              </div>
            ))}
          </div>
        </ContentContainer>
      </section>
    </div>
  );
}
