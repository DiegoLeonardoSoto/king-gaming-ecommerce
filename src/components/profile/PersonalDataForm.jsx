import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/services/firebase";
import { useUserContext } from "@/contexts/userContext";
import { profileSchema } from "@/schemas/profileSchema";
import { sileo } from "sileo";

const inputClass =
  "w-full px-4 py-3 rounded-md border border-text-secondary/30 text-background font-body text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors";

function Field({ label, id, type = "text", register, error, disabled }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-heading text-background mb-1"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        disabled={disabled}
        {...register(id)}
        className={`${inputClass} ${disabled ? "bg-surface text-text-secondary cursor-not-allowed" : ""} ${error ? "border-red-500" : ""}`}
      />
      {error && (
        <p className="text-red-500 text-xs mt-1 font-body">{error.message}</p>
      )}
    </div>
  );
}

export default function PersonalDataForm() {
  const { user, setUser } = useUserContext();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isDirty },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: user?.firstName || "",
      lastName: user?.lastName || "",
      address: user?.address || "",
      city: user?.city || "",
      zipCode: user?.zipCode || "",
    },
  });

  const onSubmit = async (data) => {
    try {
      const userRef = doc(db, "users", user.uid);
      await updateDoc(userRef, data);
      setUser({ ...user, ...data });
      sileo.success({
        title: "Datos actualizados",
        description: "Tus datos personales fueron guardados correctamente.",
      });
    } catch {
      sileo.error({
        title: "Error",
        description: "No se pudieron guardar los cambios. Intentá de nuevo.",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex-1 h-full">
      <div className="bg-white border border-surface p-6  h-full">
        <h2 className="font-heading text-xl font-bold uppercase text-background mb-6">
          Datos personales
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <Field
            label="Nombre"
            id="firstName"
            register={register}
            error={errors.firstName}
          />
          <Field
            label="Apellido"
            id="lastName"
            register={register}
            error={errors.lastName}
          />
        </div>

        <div className="mb-6">
          <label
            htmlFor="email"
            className="block text-sm font-heading text-background mb-1"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            disabled
            value={user?.email || ""}
            className={`${inputClass} bg-surface text-text-secondary cursor-not-allowed`}
          />
          <p className="text-xs text-text-secondary mt-1 font-body">
            El email no se puede modificar.
          </p>
        </div>

        <div className="mb-4">
          <Field
            label="Dirección"
            id="address"
            register={register}
            error={errors.address}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <Field
            label="Ciudad"
            id="city"
            register={register}
            error={errors.city}
          />
          <Field
            label="Código Postal"
            id="zipCode"
            register={register}
            error={errors.zipCode}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting || !isDirty}
          className="w-full sm:w-auto px-8 py-3 bg-background text-white rounded-md font-heading uppercase text-sm font-semibold tracking-wide hover:bg-brand transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Guardando..." : "Guardar cambios"}
        </button>
      </div>
    </form>
  );
}
