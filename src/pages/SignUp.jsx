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
            <div>
              <label
                htmlFor="firstName"
                className="block text-sm font-heading text-background mb-1"
              >
                Nombre
              </label>
              <input
                id="firstName"
                type="text"
                autoComplete="given-name"
                {...register("firstName")}
                className="w-full px-4 py-3 rounded-md border border-text-secondary/30 text-background font-body text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors"
                placeholder="Juan"
              />
              {errors.firstName && (
                <p className="text-danger text-xs mt-1 font-body">
                  {errors.firstName.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="lastName"
                className="block text-sm font-heading text-background mb-1"
              >
                Apellido
              </label>
              <input
                id="lastName"
                type="text"
                autoComplete="family-name"
                {...register("lastName")}
                className="w-full px-4 py-3 rounded-md border border-text-secondary/30 text-background font-body text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors"
                placeholder="Pérez"
              />
              {errors.lastName && (
                <p className="text-danger text-xs mt-1 font-body">
                  {errors.lastName.message}
                </p>
              )}
            </div>
          </div>

          {/* Email */}
          <div className="mb-4">
            <label
              htmlFor="email"
              className="block text-sm font-heading text-background mb-1"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              {...register("email")}
              className="w-full px-4 py-3 rounded-md border border-text-secondary/30 text-background font-body text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors"
              placeholder="tuemail@ejemplo.com"
            />
            {errors.email && (
              <p className="text-danger text-xs mt-1 font-body">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password y Confirmar */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-heading text-background mb-1"
              >
                Contraseña
              </label>
              <input
                id="password"
                type="password"
                autoComplete="new-password"
                {...register("password")}
                className="w-full px-4 py-3 rounded-md border border-text-secondary/30 text-background font-body text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors"
                placeholder="••••••"
              />
              {errors.password && (
                <p className="text-danger text-xs mt-1 font-body">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-heading text-background mb-1"
              >
                Confirmar
              </label>
              <input
                id="confirmPassword"
                type="password"
                autoComplete="new-password"
                {...register("confirmPassword")}
                className="w-full px-4 py-3 rounded-md border border-text-secondary/30 text-background font-body text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors"
                placeholder="••••••"
              />
              {errors.confirmPassword && (
                <p className="text-danger text-xs mt-1 font-body">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>
          </div>

          {/* Dirección */}
          <div className="mb-4">
            <label
              htmlFor="address"
              className="block text-sm font-heading text-background mb-1"
            >
              Dirección
            </label>
            <input
              id="address"
              type="text"
              autoComplete="street-address"
              {...register("address")}
              className="w-full px-4 py-3 rounded-md border border-text-secondary/30 text-background font-body text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors"
              placeholder="Av. Corrientes 1234"
            />
            {errors.address && (
              <p className="text-danger text-xs mt-1 font-body">
                {errors.address.message}
              </p>
            )}
          </div>

          {/* Ciudad y Código Postal */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <label
                htmlFor="city"
                className="block text-sm font-heading text-background mb-1"
              >
                Ciudad
              </label>
              <input
                id="city"
                type="text"
                autoComplete="address-level2"
                {...register("city")}
                className="w-full px-4 py-3 rounded-md border border-text-secondary/30 text-background font-body text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors"
                placeholder="Buenos Aires"
              />
              {errors.city && (
                <p className="text-danger text-xs mt-1 font-body">
                  {errors.city.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="zipCode"
                className="block text-sm font-heading text-background mb-1"
              >
                Código Postal
              </label>
              <input
                id="zipCode"
                type="text"
                autoComplete="postal-code"
                {...register("zipCode")}
                className="w-full px-4 py-3 rounded-md border border-text-secondary/30 text-background font-body text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors"
                placeholder="1425"
              />
              {errors.zipCode && (
                <p className="text-danger text-xs mt-1 font-body">
                  {errors.zipCode.message}
                </p>
              )}
            </div>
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
