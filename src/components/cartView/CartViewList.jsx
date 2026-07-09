import CartViewItem from "./CartViewItem";

export default function CartViewList({ cart }) {
  return (
    <div className="flex-2">
      <ul className="flex flex-col gap-4">
        {cart.map((item) => (
          <CartViewItem key={item.cartKey} {...item} />
        ))}
      </ul>
    </div>
  );
}
