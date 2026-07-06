import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { checkoutSchema } from "@/schemas/checkoutSchema";
import { useUserContext } from "@/contexts/userContext";

const inputClass =
  "w-full border border-surface rounded-md p-2 text-sm text-background placeholder:text-text-secondary focus:outline-none focus:border-brand transition-colors";

const errorClass = "text-red-500 text-xs mt-1";

function formatCardNumber(value) {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
}

function Field({ label, name, type = "text", placeholder, register, error, ...rest }) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm text-text-secondary mb-1">
        {label}
      </label>
      <input
        id={name}
        type={type}
        placeholder={placeholder}
        {...register(name)}
        {...rest}
        className={`${inputClass} ${error ? "border-red-500" : ""}`}
      />
      {error && <p className={errorClass}>{error.message}</p>}
    </div>
  );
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
            <Field
              label="Dirección"
              name="address"
              placeholder="Av. Corrientes 1234"
              register={register}
              error={errors.address}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field
                label="Ciudad"
                name="city"
                placeholder="Buenos Aires"
                register={register}
                error={errors.city}
              />
              <Field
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
                    className={`${inputClass} ${errors.cardNumber ? "border-red-500" : ""}`}
                  />
                )}
              />
              {errors.cardNumber && (
                <p className={errorClass}>{errors.cardNumber.message}</p>
              )}
            </div>
            <Field
              label="Nombre en la tarjeta"
              name="cardName"
              placeholder="JUAN PEREZ"
              register={register}
              error={errors.cardName}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field
                label="Vencimiento"
                name="expiry"
                placeholder="MM/YY"
                maxLength={5}
                register={register}
                error={errors.expiry}
              />
              <Field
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
