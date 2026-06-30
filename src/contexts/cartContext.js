import { createContext } from "react";
import { useContext } from "react";

const cartContext = createContext([]);

const useCart = () => {
  const cart = useContext(cartContext);
  if (!cart) throw new Error("useCart must be used within a CartProvider");
  return cart;
};

export { cartContext, useCart };
