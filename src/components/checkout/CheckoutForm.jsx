import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { checkoutSchema } from "@/schemas/checkoutSchema";
import { useUserContext } from "@/contexts/userContext";
import FormField from "@/components/ui/FormField";

function formatCardNumber(value) {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
}

function formatExpiry(value) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length > 2) {
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  }
  return digits;
}

export default function CheckoutForm({ onSubmit, isProcessing = false }) {
  const { user } = useUserContext();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      address: user?.address || "",
      city: user?.city || "",
      zip: user?.zipCode || "",
      cardNumber: "",
      cardName: user?.firstName
        ? `${user.firstName} ${user.lastName || ""}`.trim()
        : "",
      expiry: "",
      cvv: "",
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex-1">
      <div className="bg-white p-6 rounded-md border border-surface">
        {/* Envío */}
        <fieldset className="mb-6">
          <legend className="font-heading font-semibold uppercase text-background mb-4">
            Dirección de envío
          </legend>
          <div className="flex flex-col gap-4">
            <FormField
              label="Dirección"
              name="address"
              placeholder="Av. Corrientes 1234"
              register={register}
              error={errors.address}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                label="Ciudad"
                name="city"
                placeholder="Buenos Aires"
                register={register}
                error={errors.city}
              />
              <FormField
                label="Código postal"
                name="zip"
                placeholder="1000"
                register={register}
                error={errors.zip}
              />
            </div>
          </div>
        </fieldset>

        {/* Pago */}
        <fieldset className="mb-6">
          <legend className="font-heading font-semibold uppercase text-background mb-4">
            Datos de pago
          </legend>
          <div className="flex flex-col gap-4">
            <div>
              <label
                htmlFor="cardNumber"
                className="block text-sm text-text-secondary mb-1"
              >
                Número de tarjeta
              </label>
              <Controller
                name="cardNumber"
                control={control}
                render={({ field }) => (
                  <input
                    id="cardNumber"
                    type="text"
                    inputMode="numeric"
                    placeholder="1234 5678 9012 3456"
                    value={field.value}
                    onChange={(e) =>
                      field.onChange(formatCardNumber(e.target.value))
                    }
                    className={`w-full px-4 py-3 rounded-md border border-text-secondary/30 text-background font-body text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors ${errors.cardNumber ? "border-danger" : ""}`}
                  />
                )}
              />
              {errors.cardNumber && (
                <p className="text-danger text-xs mt-1 font-body">{errors.cardNumber.message}</p>
              )}
            </div>
            <FormField
              label="Nombre en la tarjeta"
              name="cardName"
              placeholder="JUAN PEREZ"
              register={register}
              error={errors.cardName}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="expiry"
                  className="block text-sm text-text-secondary mb-1"
                >
                  Vencimiento
                </label>
                <Controller
                  name="expiry"
                  control={control}
                  render={({ field }) => (
                    <input
                      id="expiry"
                      type="text"
                      inputMode="numeric"
                      placeholder="MM/YY"
                      value={field.value}
                      onChange={(e) =>
                        field.onChange(formatExpiry(e.target.value))
                      }
                      className={`w-full px-4 py-3 rounded-md border border-text-secondary/30 text-background font-body text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors ${errors.expiry ? "border-danger" : ""}`}
                    />
                  )}
                />
                {errors.expiry && (
                  <p className="text-danger text-xs mt-1 font-body">{errors.expiry.message}</p>
                )}
              </div>
              <FormField
                label="CVV"
                name="cvv"
                placeholder="123"
                type="password"
                inputMode="numeric"
                maxLength={4}
                register={register}
                error={errors.cvv}
              />
            </div>
          </div>
        </fieldset>

        <button
          type="submit"
          disabled={isSubmitting || isProcessing}
          className="w-full bg-background text-white font-heading uppercase font-bold p-3 rounded-md hover:bg-brand hover:cursor-pointer transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting || isProcessing ? "Procesando..." : "Realizar pedido"}
        </button>
      </div>
    </form>
  );
}
