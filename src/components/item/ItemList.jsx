import Item from "@/components/item/Item";

export default function ItemList({ products }) {

  return products?.map((product) => (
    <Item key={product.id} {...product} />
  ));
}
