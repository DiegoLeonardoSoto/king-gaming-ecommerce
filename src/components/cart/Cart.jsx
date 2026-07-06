import { IconX } from "@tabler/icons-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import CartList from "./CartList";
import EmptyCart from "./EmptyCart";
import { useCartContext } from "@/contexts/cartContext";

export default function Cart() {
  const {
    isOpen,
    closeCart,
    cart,
    totalPriceCart,
    quantityCart,
    clearFromCart,
  } = useCartContext();

  const isEmpty = cart.length === 0;

  return (
    <motion.aside
      initial={{ opacity: 0, x: "100%" }}
      animate={isOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: "100%" }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="bg-white z-60 absolute top-0 right-0 w-96 h-dvh flex flex-col p-7"

      onClick={(e) => {
        e.stopPropagation();
      }}
    >
      <div className="flex justify-between items-center">
        <span className="font-semibold font-heading uppercase">Mi Carrito</span>
        <button className="hover:cursor-pointer" onClick={closeCart}>
          <IconX stroke={2} />
        </button>
      </div>

      <hr className="my-2 text-surface" />

      {isEmpty ? (
        <EmptyCart />
      ) : (
        <CartList
          items={cart}
          quantityCart={quantityCart}
          totalPrice={totalPriceCart}
        />
      )}

      <hr className="my-2 text-surface" />

      {quantityCart > 0 ? (
        <>
          <Link
            to="/cart"
            onClick={closeCart}
            className="bg-brand text-white font-heading uppercase p-2 font-bold hover:cursor-pointer text-center block"
          >
            Iniciar compra
          </Link>
          {cart.length > 1 && (
            <button
              onClick={clearFromCart}
              className="bg-background text-white font-heading uppercase p-2 font-bold hover:bg-danger hover:cursor-pointer transition-all duration-200 mt-2"
            >
              Vaciar carrito
            </button>
          )}
        </>
      ) : (
        <Link
          to="/products"
          onClick={closeCart}
          className="bg-background text-white font-heading uppercase p-2 font-bold hover:bg-brand hover:cursor-pointer transition-all duration-200 text-center block"
        >
          Explora nuestros productos
        </Link>
      )}
    </motion.aside>
  );
}
