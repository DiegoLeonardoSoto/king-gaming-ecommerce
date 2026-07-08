import { useFetchProduct } from "@/hooks/useFetchProduct";
import ItemDetailSkeleton from "@/components/item/ItemDetailSkeleton";
import { useParams } from "react-router-dom";
import { useCartContext } from "@/contexts/cartContext";
import ButtonLink from "@/components/ui/ButtonLink";
import ItemDetail from "@/components/item/ItemDetail";

export default function ItemDetailContainer() {
  const { slugProduct } = useParams();
  const { addToCart } = useCartContext();

  const {
    state: { product, loading, error },
  } = useFetchProduct({ slug: slugProduct });

  if (loading) return <ItemDetailSkeleton />;

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center gap-6 min-h-[50vh]">
        <span className="text-8xl font-heading font-black text-brand">404</span>
        <p className="text-text-secondary text-xl">
          El producto que buscás no existe o fue eliminado.
        </p>
        <ButtonLink to="/products">
          Ver todos los productos
        </ButtonLink>
      </div>
    );
  }

  const isOutOfStock = product.stock != null && product.stock <= 0;

  return (
    <ItemDetail
      product={product}
      isOutOfStock={isOutOfStock}
      addToCart={addToCart}
    />
  );
}
