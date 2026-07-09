import ContentContainer from "@/layout/ContentContainer";

export default function ConfirmationSkeleton() {
  return (
    <ContentContainer>
      <section className="w-full max-w-2xl mx-auto">
        {/* Icono + título */}
        <div className="flex flex-col items-center text-center mb-10">
          <div className="shimmer w-20 h-20 rounded-full mb-6" />
          <div className="shimmer h-9 w-64 rounded mb-2" />
          <div className="shimmer h-6 w-48 rounded" />
        </div>

        {/* Bloque de entrega */}
        <div className="bg-white border border-surface rounded-md p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="shimmer w-6 h-6 rounded" />
            <div className="shimmer h-6 w-40 rounded" />
          </div>
          <div className="shimmer h-5 w-full rounded" />
          <div className="shimmer h-5 w-3/4 rounded mt-2" />
        </div>

        {/* Resumen del pedido */}
        <div className="bg-white border border-surface rounded-md overflow-hidden mb-8">
          <div className="p-6 border-b border-surface">
            <div className="shimmer h-6 w-48 rounded" />
          </div>

          <ul className="divide-y divide-surface">
            {Array.from({ length: 2 }).map((_, i) => (
              <li key={i} className="flex gap-4 p-4">
                <div className="shimmer w-14 h-14 rounded-md shrink-0" />
                <div className="flex-1 min-w-0 flex flex-col gap-2">
                  <div className="shimmer h-4 w-3/4 rounded" />
                  <div className="shimmer h-3 w-1/4 rounded" />
                  <div className="flex justify-between items-end mt-1">
                    <div className="shimmer h-4 w-16 rounded" />
                    <div className="shimmer h-5 w-20 rounded" />
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex justify-between items-center px-6 py-4 bg-surface/50 border-t border-surface">
            <div className="shimmer h-4 w-16 rounded" />
            <div className="shimmer h-7 w-24 rounded" />
          </div>
        </div>

        {/* Botones de acción */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <div className="shimmer h-12 w-48 rounded-md" />
          <div className="shimmer h-12 w-48 rounded-md" />
        </div>
      </section>
    </ContentContainer>
  );
}
