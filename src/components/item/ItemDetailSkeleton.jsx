import ContentContainer from "@/layout/ContentContainer";
import ItemCarouselSkeleton from "@/components/item/ItemCarouselSkeleton";

export default function ItemDetailSkeleton() {
  return (
    <div className="flex flex-col items-center">
      {/* ── Hero section: carrusel + info ── */}
      <section>
        <ContentContainer>
          <div className="flex w-full flex-col md:flex-row gap-4">
            {/* ── Carrusel ── */}
            <div className="flex-[1.5]">
              <ItemCarouselSkeleton />
            </div>

            {/* ── Info del producto ── */}
            <div className="flex-1">
              {/* ── Brand ── */}
              <div className="shimmer h-3 md:h-4 w-20 md:w-24 rounded" />

              {/* ── Name ── */}
              <div className="shimmer h-6 md:h-8 w-44 md:w-56 rounded mt-3.5" />

              {/* ── Price ── */}
              <div className="shimmer h-10 md:h-12 w-48 md:w-80 rounded mt-3.5" />

              {/* ── Badges ── */}
              <div className="flex gap-4 mt-4">
                <div className="shimmer h-8 md:h-10 w-28 md:w-36 rounded-sm" />
                <div className="shimmer h-8 md:h-10 w-32 md:w-40 rounded-sm" />
              </div>

              {/* ── Color swatches ── */}
              <div className="mt-6">
                <div className="shimmer h-4 w-12 rounded mb-2" />
                <div className="flex gap-4">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="shimmer w-10 h-10 rounded-full" />
                  ))}
                </div>
              </div>

              {/* ── Quantity + CTA ── */}
              <div className="flex flex-col mt-6">
                <div className="shimmer h-4 w-20 rounded mb-2" />
                <div className="flex flex-col md:flex-row gap-5">
                  <div className="shimmer h-10 md:h-12 w-36 rounded-sm" />
                  <div className="shimmer h-10 md:h-12 w-full md:w-80 md:flex-1 rounded-md" />
                </div>
              </div>

              <hr className="my-4 text-surface" />

              {/* ── Accordion sections ── */}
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
      <section>
        <ContentContainer>
          <div className="w-full md:w-7xl">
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
