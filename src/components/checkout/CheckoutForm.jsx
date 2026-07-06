import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { checkoutSchema } from "@/schemas/checkoutSchema";

const inputClass =
  "w-full border border-surface rounded-md p-2 text-sm text-background placeholder:text-text-secondary focus:outline-none focus:border-brand transition-colors";

const errorClass = "text-red-500 text-xs mt-1";

function Field({ label, name, type = "text", placeholder, register, error }) {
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
        className={`${inputClass} ${error ? "border-red-500" : ""}`}
      />
      {error && <p className={errorClass}>{error.message}</p>}
    </div>
  );
}

export default function CheckoutForm({ onSubmit }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      zip: "",
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex-1">
      <div className="bg-white p-6 rounded-md border border-surface">
        {/* Contacto */}
        <fieldset className="mb-6">
          <legend className="font-heading font-semibold uppercase text-background mb-4">
            Datos de contacto
          </legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field
              label="Nombre"
              name="firstName"
              placeholder="Juan"
              register={register}
              error={errors.firstName}
            />
            <Field
              label="Apellido"
              name="lastName"
              placeholder="Pérez"
              register={register}
              error={errors.lastName}
            />
            <Field
              label="Email"
              name="email"
              type="email"
              placeholder="juan@email.com"
              register={register}
              error={errors.email}
            />
            <Field
              label="Teléfono"
              name="phone"
              type="tel"
              placeholder="+54 11 1234-5678"
              register={register}
              error={errors.phone}
            />
          </div>
        </fieldset>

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

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-background text-white font-heading uppercase font-bold p-3 rounded-md hover:bg-brand hover:cursor-pointer transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Procesando..." : "Realizar pedido"}
        </button>
      </div>
    </form>
  );
}
