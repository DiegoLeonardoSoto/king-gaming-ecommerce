import { useState, Fragment } from "react";
import { Link } from "react-router-dom";
import { formatPrice } from "@/utilities/formatPrice";
import {
  IconShieldCheck,
  IconTruckDelivery,
  IconMinus,
  IconPlus,
  IconPackage,
  IconFileText,
  IconSettings,
  IconShoppingCartUp,
  IconCheck,
} from "@tabler/icons-react";
import { sileo } from "sileo";
import ItemCarousel from "@/components/item/ItemCarousel";
import ItemCount from "@/components/item/ItemCount";
import ContentContainer from "@/layout/ContentContainer";
import Button from "@/components/ui/Button";
import { useCartContext } from "@/contexts/cartContext";

export default function ItemDetail({ product, isOutOfStock, addToCart }) {
  const [quantity, setQuantity] = useState(1);
  const [boxOpen, setBoxOpen] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [specsOpen, setSpecsOpen] = useState(false);
  const [selectedColor, setSelectedColor] = useState(null);
  const { cart } = useCartContext();

  const {
    price,
    protectedPurchase,
    keySpec,
    colors,
    techSpec,
    boxContents,
    productImages,
    description,
    freeShipping,
    name,
    brand,
    stock,
  } = product;

  const activeColor = selectedColor ?? colors?.[0] ?? null;

  const cartKey =
    product && activeColor ? `${product.id}-${activeColor.name}` : null;
  const isInCart =
    cartKey && cart.some((item) => item.cartKey === cartKey);

  const handleAddToCart = () => {
    if(!activeColor) return;
    addToCart(product, quantity, activeColor);
    sileo.success({
      title: "Agregado al carrito",
      description: (
        <div className="flex items-center gap-2">
          <div className="flex-1 ">
            <img className="rounded-lg" src={productImages[0]} />
          </div>
          <div className="flex-2 flex flex-col">
            <span className="">Unidades: {quantity}</span>
            <span className=" font-bold text-lg text-background">{name}</span>
            <span className="text-background">{formatPrice(price)}</span>
          </div>
        </div>
      ),
      duration: 3000,
    });
  };

  return (
    <div className="flex flex-col items-center">
      <section>
        <ContentContainer>
          <div className="flex w-full flex-col md:flex-row gap-4">
            <div className="flex-[1.5]">
              <ItemCarousel images={productImages} name={name} />
            </div>
            <div className="flex-1">
              <p className="uppercase text-text-secondary text-sm md:text-base">{brand}</p>
              <h1 className="uppercase font-bold text-xl md:text-2xl font-heading text-background">
                {name}
              </h1>
              <p
                className={`font-bold text-4xl md:text-6xl font-heading ${isOutOfStock ? "text-text-secondary line-through decoration-[4px]" : "text-brand no-underline"}`}
              >
                {formatPrice(price)}
              </p>
              {isOutOfStock && (
                <span className="text-danger font-bold font-heading uppercase">
                  Sin stock
                </span>
              )}

              <div className="flex gap-4 mt-4">
                {freeShipping && (
                  <div className="flex items-center gap-2 border-green-400 border-2 px-3 py-2 rounded-sm">
                    <IconTruckDelivery className="text-green-500" stroke={2} />
                    <span className="text-green-500 font-medium text-xs md:text-sm uppercase">
                      Envio Gratis
                    </span>
                  </div>
                )}
                {protectedPurchase && (
                  <div className="flex items-center gap-2 border-brand border-2 px-3 py-2 rounded-sm">
                    <IconShieldCheck className="text-brand" stroke={2} />
                    <span className="text-brand font-medium text-xs md:text-sm uppercase">
                      Compra protegida
                    </span>
                  </div>
                )}
              </div>

              {colors?.length > 0 && (
                <div className="mt-6">
                  <label className="text-text-secondary uppercase text-sm font-medium">
                    Color:
                  </label>
                  <div className="flex gap-4 mt-2">
                    {colors.map(({ hex, name }, index) => {
                      const isLight =
                        hex.toLowerCase() === "#ffffff" ||
                        name.toLowerCase() === "blanco";

                      return (
                        <label
                          key={name || index}
                          className="cursor-pointer w-10 h-10 rounded-full border-2 grid place-content-center transition-colors"
                          style={{
                            borderColor: isLight ? "#dedede" : hex,
                          }}
                        >
                          <input
                            type="radio"
                            name="color"
                            value={name}
                            checked={activeColor?.name === name}
                            onChange={() => setSelectedColor({ hex, name })}
                            className="sr-only peer"
                          />
                          <span
                            className="w-6 h-6 rounded-full scale-[0.7] peer-checked:scale-[1.1] transition-transform duration-120ms ease-in-out block"
                            style={{
                              backgroundColor: isLight ? "#dedede" : hex,
                            }}
                          />
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className=" flex flex-col mt-6">
                <label className="text-text-secondary uppercase text-sm font-medium mb-2">
                  Cantidad:
                </label>

                {isInCart ? (
                  <div className="flex flex-col md:flex-row items-center gap-5">
                    <div className="flex items-center gap-2 text-green-600 font-heading uppercase font-bold">
                      <IconCheck stroke={2} />
                      <span>Agregado</span>
                    </div>
                    <Link
                      to="/cart"
                      className="bg-brand text-white px-6 py-3 rounded-md font-heading uppercase font-bold hover:bg-brand/90 transition-colors"
                    >
                      Ir al carrito
                    </Link>
                  </div>
                ) : (
                  <div className="flex flex-col md:flex-row  gap-5">
                    <ItemCount
                      value={quantity}
                      onChange={setQuantity}
                      max={stock}
                      disabled={isOutOfStock}
                    />

                    {isOutOfStock ? (
                      <button
                        disabled
                        className="flex-3 flex w-full bg-danger text-white rounded-md justify-center items-center font-heading uppercase font-bold cursor-not-allowed"
                      >
                        Producto sin stock
                      </button>
                    ) : (
                      <Button onClick={handleAddToCart} fullWidth>
                        Añadir al carrito
                        <IconShoppingCartUp stroke={2} />
                      </Button>
                    )}
                  </div>
                )}
              </div>
              <hr className="my-4 text-surface" />

              <div className="flex flex-col w-full border-2 border-background">
                <div className="flex flex-col">
                  <button
                    onClick={() => setBoxOpen(!boxOpen)}
                    className={`flex justify-between items-center p-2 w-full ${boxOpen ? "bg-background text-white" : "bg-white text-background"} transition-all duration-200 ease-in-out hover:cursor-pointer hover:bg-background hover:text-white`}
                  >
                    <div className="flex gap-2 items-center">
                      <IconPackage stroke={2} />
                      <span className="font-heading font-semibold uppercase">
                        Contenido de la caja
                      </span>
                    </div>
                    {boxOpen ? (
                      <IconMinus stroke={2} />
                    ) : (
                      <IconPlus stroke={2} />
                    )}
                  </button>
                  <div
                    className={`grid transition-all duration-200 ease-in-out ${
                      boxOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden min-h-0">
                      <ul className="flex flex-col gap-3 py-4 pr-2 pl-8 list-disc text-text-secondary">
                        {boxContents &&
                          boxContents.map((item, index) => (
                            <li key={index}>{item}</li>
                          ))}
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col border-y-2">
                  <button
                    onClick={() => setSummaryOpen(!summaryOpen)}
                    className={`flex justify-between items-center p-2 w-full ${summaryOpen ? "bg-background text-white" : "bg-white text-background"} transition-all duration-200 ease-in-out hover:cursor-pointer hover:bg-background hover:text-white`}
                  >
                    <div className="flex gap-2 items-center">
                      <IconFileText stroke={2} />
                      <span className="font-heading font-semibold uppercase">
                        Resumen
                      </span>
                    </div>
                    {summaryOpen ? (
                      <IconMinus stroke={2} />
                    ) : (
                      <IconPlus stroke={2} />
                    )}
                  </button>

                  <div
                    className={`grid transition-all duration-200 ease-in-out ${
                      summaryOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden min-h-0">
                      <div className="px-8 py-4 text-text-secondary">
                        {keySpec?.map(({ key, value }) => (
                          <Fragment key={key}>
                            <div className="flex pt-2">
                              <dt className="font-heading font-semibold uppercase flex-1">
                                {key}
                              </dt>
                              <dd className="font-body flex-2">{value}</dd>
                            </div>
                            <hr className="my-2" />
                          </Fragment>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col">
                  <button
                    onClick={() => setSpecsOpen(!specsOpen)}
                    className={`flex justify-between items-center p-2 w-full ${specsOpen ? "bg-background text-white" : "bg-white text-background"} transition-all duration-200 ease-in-out hover:cursor-pointer hover:bg-background hover:text-white`}
                  >
                    <div className="flex gap-2 items-center">
                      <IconSettings stroke={2} />
                      <span className="font-heading font-semibold uppercase">
                        Especificaciones
                      </span>
                    </div>
                    {specsOpen ? (
                      <IconMinus stroke={2} />
                    ) : (
                      <IconPlus stroke={2} />
                    )}
                  </button>

                  <div
                    className={`grid transition-all duration-200 ease-in-out ${
                      specsOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden min-h-0">
                      <div className="px-8 py-4 text-text-secondary">
                        {techSpec?.map(({ key, value }) => (
                          <Fragment key={key}>
                            <div className="flex pt-2">
                              <dt className="font-heading font-semibold uppercase flex-1">
                                {key}
                              </dt>
                              <dd className="font-body flex-2">{value}</dd>
                            </div>
                            <hr className="my-2" />
                          </Fragment>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ContentContainer>
      </section>
      <hr className="my-8 w-full text-surface" />
      <section>
        <ContentContainer>
          {description?.map(({ title, paragraph }) => {
            return (
              <div className="pb-4" key={title}>
                <h2 className="font-heading font-semibold uppercase text-xl mb-2">
                  {title}
                </h2>
                <p>{paragraph}</p>
              </div>
            );
          })}
        </ContentContainer>
      </section>
    </div>
  );
}
