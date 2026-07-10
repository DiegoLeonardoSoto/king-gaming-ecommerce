import { IconX } from "@tabler/icons-react";
import { motion } from "motion/react";
import CartList from "./CartList";
import EmptyCart from "./EmptyCart";
import { useCartContext } from "@/contexts/cartContext";
import Button from "@/components/ui/Button";
import ButtonLink from "@/components/ui/ButtonLink";

export default function Cart() {
  const {
    isOpen,
    closeCart,
    cart,
    isEmpty,
    totalPriceCart,
    quantityCart,
    clearFromCart,
  } = useCartContext();

  return (
    <motion.aside
      initial={{ opacity: 0, x: "100%" }}
      animate={isOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: "100%" }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="bg-white z-60 absolute top-0 right-0 w-full md:w-96 h-dvh flex flex-col p-7"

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
          <ButtonLink to="/cart" onClick={closeCart} fullWidth>
            Iniciar compra
          </ButtonLink>
          {cart.length > 1 && (
            <Button
              onClick={clearFromCart}
              fullWidth
              className="mt-2 hover:bg-danger!"
            >
              Vaciar carrito
            </Button>
          )}
        </>
      ) : (
        <ButtonLink to="/products" onClick={closeCart} fullWidth>
          Explora nuestros productos
        </ButtonLink>
      )}
    </motion.aside>
  );
}
