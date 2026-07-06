import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/services/firebase";
import { useCartContext } from "@/contexts/cartContext";
import { useUserContext } from "@/contexts/userContext";
import { formatPrice } from "@/utilities/formatPrice";
import { Link } from "react-router-dom";
import { sileo } from "sileo";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import ContentContainer from "@/layout/ContentContainer";

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, totalPriceCart, quantityCart, clearFromCart } =
    useCartContext();
  const { user } = useUserContext();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isLoggedIn = !!user;
  const isEmpty = cart.length === 0;

  const estimatedDelivery = new Date();
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 7);

  const handleSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const orderItems = cart.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.productImages?.[0] || null,
        slug: item.slug || null,
        selectedColor: item.selectedColor || null,
      }));

      const orderData = {
        userId: user.uid,
        items: orderItems,
        total: totalPriceCart,
        shipping: {
          address: data.address,
          city: data.city,
          zip: data.zip,
        },
        payment: {
          cardName: data.cardName,
          cardLastFour: data.cardNumber.slice(-4),
        },
        status: "pending",
        estimatedDelivery: estimatedDelivery.toISOString(),
        createdAt: serverTimestamp(),
      };

      const docRef = await addDoc(
        collection(db, "users", user.uid, "orders"),
        orderData,
      );

      clearFromCart();
      navigate(`/checkout/${docRef.id}`, {
        state: { ...orderData, createdAt: null },
      });
    } catch {
      sileo.error({
        title: "Error",
        description: "No se pudo procesar el pedido. Intentá de nuevo.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ContentContainer>
      <section className="w-full">
        <h1 className="font-heading text-3xl font-bold uppercase text-background mb-8">
          Checkout
        </h1>

        {isEmpty ? (
          <div className="flex flex-col items-center justify-center gap-6 py-16">
            <p className="text-text-secondary text-lg">
              No tenés productos en el carrito.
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
            {!isLoggedIn ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-6 py-16 bg-white p-6 rounded-md border border-surface">
                <p className="text-text-secondary text-lg text-center">
                  Es necesario iniciar sesión para continuar con la compra.
                </p>
                <Link
                  to="/login"
                  state={{ from: "/checkout" }}
                  className="bg-background text-white px-8 py-3 rounded-md font-heading uppercase font-bold hover:bg-brand transition-colors"
                >
                  INICIAR SESION
                </Link>
              </div>
            ) : (
              <CheckoutForm
                onSubmit={handleSubmit}
                isProcessing={isSubmitting}
              />
            )}

            {/* Resumen del carrito */}
            <div className="flex-1">
              <div className="bg-white p-6 rounded-md border border-surface sticky top-28">
                <h2 className="font-heading font-semibold uppercase text-lg text-background mb-4">
                  Tu pedido
                </h2>

                <ul className="flex flex-col gap-3 mb-4">
                  {cart.map((item) => (
                    <li
                      key={item.id}
                      className="flex justify-between items-start"
                    >
                      <div className="flex gap-3 min-w-0">
                        <div className="w-12 h-12 shrink-0">
                          <img
                            src={item.productImages[0]}
                            alt={item.name}
                            className="w-full h-full object-cover rounded-md"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-background truncate">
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
                          <p className="text-xs text-text-secondary">
                            Cantidad: {item.quantity}
                          </p>
                        </div>
                      </div>
                      <span className="text-sm font-semibold text-background whitespace-nowrap ml-3">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <hr className="text-surface mb-4" />

                <div className="flex flex-col gap-2">
                  <div className="flex justify-between text-text-secondary text-sm">
                    <span>Unidades</span>
                    <span>{quantityCart}</span>
                  </div>
                  <div className="flex justify-between text-xl font-heading font-bold text-background">
                    <span>Total</span>
                    <span>{totalPriceCart}</span>
                  </div>
                  <hr className="text-surface" />
                  <div className="flex justify-between text-text-secondary text-sm">
                    <span>Entrega estimada</span>
                    <span>
                      {estimatedDelivery.toLocaleDateString("es-AR", {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                      })}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </ContentContainer>
  );
}
