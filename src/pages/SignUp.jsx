import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  updateProfile,
} from "firebase/auth";
import { auth, db } from "@/services/firebase";
import { doc, setDoc } from "firebase/firestore";
import { sileo } from "sileo";
import { IconBrandGoogle } from "@tabler/icons-react";
import { signUpSchema } from "@/schemas/signUpSchema";
import FormField from "@/components/ui/FormField";

export default function SignUp() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/";
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(signUpSchema),
  });

  const onSubmit = async (data) => {
    try {
      const { user } = await createUserWithEmailAndPassword(
        auth,
        data.email,
        data.password,
      );

      await updateProfile(user, {
        displayName: data.firstName,
      });

      await setDoc(doc(db, "users", user.uid), {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        address: data.address,
        city: data.city,
        zipCode: data.zipCode,
      });

      sileo.success({
        title: "¡Cuenta creada!",
        description: "Tu cuenta fue creada con éxito.",
      });
      navigate(from);
    } catch {
      sileo.error({
        title: "Error",
        description: "No se pudo crear la cuenta. ¿Ya existe ese email?",
      });
    }
  };

  const handleGoogleSignUp = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      sileo.success({
        title: "¡Bienvenido!",
        description: "Iniciaste sesión con Google.",
      });
      navigate(from);
    } catch {
      sileo.error({
        title: "Error",
        description: "No se pudo iniciar sesión con Google.",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-10">
          <Link to="/">
            <img
              src="/assets/logo-color.svg"
              alt="King Gaming"
              className="w-48"
            />
          </Link>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white rounded-lg p-8"
        >
          <h2 className="font-heading text-2xl text-background text-center mb-8">
            CREAR CUENTA
          </h2>

          {/* Nombre y Apellido */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <FormField
              label="Nombre"
              name="firstName"
              placeholder="Juan"
              autoComplete="given-name"
              register={register}
              error={errors.firstName}
            />
            <FormField
              label="Apellido"
              name="lastName"
              placeholder="Pérez"
              autoComplete="family-name"
              register={register}
              error={errors.lastName}
            />
          </div>

          {/* Email */}
          <div className="mb-4">
            <FormField
              label="Email"
              name="email"
              type="email"
              placeholder="tuemail@ejemplo.com"
              autoComplete="email"
              register={register}
              error={errors.email}
            />
          </div>

          {/* Password y Confirmar */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <FormField
              label="Contraseña"
              name="password"
              type="password"
              placeholder="••••••"
              autoComplete="new-password"
              register={register}
              error={errors.password}
            />
            <FormField
              label="Confirmar"
              name="confirmPassword"
              type="password"
              placeholder="••••••"
              autoComplete="new-password"
              register={register}
              error={errors.confirmPassword}
            />
          </div>

          {/* Dirección */}
          <div className="mb-4">
            <FormField
              label="Dirección"
              name="address"
              placeholder="Av. Corrientes 1234"
              autoComplete="street-address"
              register={register}
              error={errors.address}
            />
          </div>

          {/* Ciudad y Código Postal */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <FormField
              label="Ciudad"
              name="city"
              placeholder="Buenos Aires"
              autoComplete="address-level2"
              register={register}
              error={errors.city}
            />
            <FormField
              label="Código Postal"
              name="zipCode"
              placeholder="1425"
              autoComplete="postal-code"
              register={register}
              error={errors.zipCode}
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-background text-white rounded-md font-heading uppercase text-sm font-semibold tracking-wide hover:bg-brand transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Creando cuenta..." : "CREAR CUENTA"}
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <hr className="flex-1 border-text-secondary/20" />
            <span className="text-xs text-text-secondary font-body uppercase">
              o
            </span>
            <hr className="flex-1 border-text-secondary/20" />
          </div>

          {/* Google */}
          <button
            type="button"
            onClick={handleGoogleSignUp}
            className="w-full py-3 border-2 border-text-secondary/30 text-background rounded-md font-heading uppercase text-sm font-semibold tracking-wide hover:border-background transition-colors duration-200 cursor-pointer flex items-center justify-center gap-2"
          >
            <IconBrandGoogle size={20} />
            Registrarse con Google
          </button>

          {/* Login link */}
          <p className="text-center text-sm text-text-secondary font-body mt-6">
            ¿Ya tenés cuenta?{" "}
            <Link
              to="/login"
              className="text-brand hover:underline font-semibold"
            >
              Iniciar sesión
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
