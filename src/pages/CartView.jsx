import { useCartContext } from "@/contexts/cartContext";
import { formatPrice } from "@/utilities/formatPrice";
import { Link } from "react-router-dom";
import { IconTrash } from "@tabler/icons-react";
import QuantityStepper from "@/components/product/QuantityStepper";
import ContentContainer from "@/layout/ContentContainer";

export default function CartView() {
  const {
    cart,
    totalPriceCart,
    quantityCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCartContext();

  const isEmpty = cart.length === 0;

  return (
    <ContentContainer>
      <section className="w-full">
        <h1 className="font-heading text-3xl font-bold uppercase text-background mb-8">
          Mi Carrito
        </h1>
        <h2 className="font-heading font-semibold uppercase text-lg text-background mb-4">
          Productos ({quantityCart})
        </h2>

        {isEmpty ? (
          <div className="flex flex-col items-center justify-center gap-6 py-16">
            <p className="text-text-secondary text-lg">
              Tu carrito está vacío.
            </p>
            <Link
              to="/products"
              className="bg-background text-white px-8 py-3 rounded-md font-heading uppercase font-bold hover:bg-brand transition-colors"
            >
              Ver productos
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Columna izquierda: items */}
            <div className="flex-2">
              <ul className="flex flex-col gap-4">
                {cart.map((item) => (
                  <li
                    key={item.id}
                    className="flex gap-4 bg-white p-4 rounded-md border border-surface"
                  >
                    <div className="w-20 h-20 shrink-0">
                      <img
                        src={item.productImages[0]}
                        alt={item.name}
                        className="w-full h-full object-cover rounded-md"
                      />
                    </div>

                    <div className="flex flex-col justify-between flex-1 min-w-0">
                      <div>
                        <p className="font-heading font-semibold text-background truncate">
                          {item.name}
                        </p>
                        {item.selectedColor && (
                          <p className="text-xs text-text-secondary">
                            Color: {item.selectedColor.name}{" "}
                            <span
                              className="inline-block w-3 h-3 rounded-full border border-surface align-middle"
                              style={{
                                backgroundColor: item.selectedColor.hex,
                              }}
                            />
                          </p>
                        )}
                        <p className="text-sm text-text-secondary">
                          {formatPrice(item.price)} c/u
                        </p>
                      </div>
                      <QuantityStepper
                        value={item.quantity}
                        onChange={(newQty) => {
                          if (newQty > item.quantity) increaseQuantity(item.id);
                          else decreaseQuantity(item.id);
                        }}
                        max={item.stock}
                        min={1}
                      />
                    </div>

                    <div className="flex items-center gap-3">
                      <p className="font-heading font-bold text-background whitespace-nowrap">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                      <button
                        type="button"
                        className="p-2 rounded-md hover:bg-red-50 hover:text-red-500 hover:cursor-pointer transition-colors duration-200"
                        aria-label={`Eliminar ${item.name}`}
                        onClick={() => removeFromCart(item)}
                      >
                        <IconTrash stroke={2} size={18} />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Columna derecha: resumen */}
            <div className="flex-1">
              <div className="bg-white p-6 rounded-md border border-surface sticky top-28">
                <h2 className="font-heading font-semibold uppercase text-lg text-background mb-4">
                  Resumen
                </h2>

                <div className="flex flex-col gap-3">
                  <div className="flex justify-between text-text-secondary">
                    <span>Unidades</span>
                    <span>{quantityCart}</span>
                  </div>

                  <hr className="text-surface" />

                  <div className="flex justify-between text-xl font-heading font-bold text-background">
                    <span>Total</span>
                    <span>{totalPriceCart}</span>
                  </div>
                </div>

                <Link
                  to="/checkout"
                  className="w-full mt-6 bg-background text-white font-heading uppercase font-bold p-3 rounded-md hover:bg-brand hover:cursor-pointer transition-colors duration-200 text-center block"
                >
                  Ir a pagar
                </Link>
              </div>
            </div>
          </div>
        )}
      </section>
    </ContentContainer>
  );
}
