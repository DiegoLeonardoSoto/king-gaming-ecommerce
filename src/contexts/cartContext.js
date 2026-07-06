import { createContext } from "react";
import { useContext } from "react";

const cartContext = createContext([]);

const useCartContext = () => {
  const cart = useContext(cartContext);
  if (!cart) throw new Error("useCartContext must be used within a CartProvider");
  return cart;
};

export { cartContext, useCartContext };
