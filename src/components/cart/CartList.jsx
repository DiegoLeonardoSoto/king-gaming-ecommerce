import { Fragment } from "react";
import CartItem from "./CartItem";

export default function CartList({ items, quantityCart, totalPrice }) {
  return (
    <div className="flex flex-col">
      {items.map((item) => (
        <Fragment key={item.cartKey}>
          <CartItem item={item} />
          <hr className="my-2 text-surface w-full" />
        </Fragment>
      ))}

      <div className="flex justify-between uppercase mb-2">
        <p>Unidades</p>
        <span>{quantityCart}</span>
      </div>

      <div className="flex justify-between font-medium text-xl uppercase">
        <p>total:</p>
        <span>{totalPrice}</span>
      </div>
    </div>
  );
}
