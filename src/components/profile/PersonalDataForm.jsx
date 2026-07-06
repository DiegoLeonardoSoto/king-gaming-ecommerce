import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/services/firebase";
import { useUserContext } from "@/contexts/userContext";
import { profileSchema } from "@/schemas/profileSchema";
import { sileo } from "sileo";
import FormField from "@/components/ui/FormField";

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
          <FormField
            label="Nombre"
            name="firstName"
            register={register}
            error={errors.firstName}
          />
          <FormField
            label="Apellido"
            name="lastName"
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
            className="w-full px-4 py-3 rounded-md border border-text-secondary/30 bg-surface text-text-secondary cursor-not-allowed font-body text-sm"
          />
          <p className="text-xs text-text-secondary mt-1 font-body">
            El email no se puede modificar.
          </p>
        </div>

        <div className="mb-4">
          <FormField
            label="Dirección"
            name="address"
            register={register}
            error={errors.address}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <FormField
            label="Ciudad"
            name="city"
            register={register}
            error={errors.city}
          />
          <FormField
            label="Código Postal"
            name="zipCode"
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
