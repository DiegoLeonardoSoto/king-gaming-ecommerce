import Item from "@/components/item/Item";

export default function ItemList({ products }) {
  return (
    <section className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {products?.map((product) => (
        <Item key={product.id} {...product} />
      ))}
    </section>
  );
}
