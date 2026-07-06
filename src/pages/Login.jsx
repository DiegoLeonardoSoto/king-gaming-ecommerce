import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
} from "firebase/auth";
import { auth } from "@/services/firebase";
import { sileo } from "sileo";
import { IconBrandGoogle } from "@tabler/icons-react";
import { loginSchema } from "@/schemas/loginSchema";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/";
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    try {
      await signInWithEmailAndPassword(auth, data.email, data.password);
      sileo.success({
        title: "¡Bienvenido de vuelta!",
        description: "Iniciaste sesión correctamente.",
      });
      navigate(from);
    } catch {
      sileo.error({
        title: "Error",
        description: "Credenciales inválidas. Revisá tu email y contraseña.",
      });
    }
  };

  const handleGoogleLogin = async () => {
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
    <div className="min-h-screen flex items-center justify-center  px-4">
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
            INICIAR SESION
          </h2>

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

          {/* Password */}
          <div className="mb-6">
            <label
              htmlFor="password"
              className="block text-sm font-heading text-background mb-1"
            >
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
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

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-background text-white rounded-md font-heading uppercase text-sm font-semibold tracking-wide hover:bg-brand transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Iniciando sesión..." : "INICIAR SESION"}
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
            onClick={handleGoogleLogin}
            className="w-full py-3 border-2 border-text-secondary/30 text-background rounded-md font-heading uppercase text-sm font-semibold tracking-wide hover:border-background transition-colors duration-200 cursor-pointer flex items-center justify-center gap-2"
          >
            <IconBrandGoogle size={20} />
            Iniciar con Google
          </button>

          {/* Register link */}
          <p className="text-center text-sm text-text-secondary font-body mt-6">
            ¿No tenés cuenta?{" "}
            <Link
              to="/signup"
              className="text-brand hover:underline font-semibold"
            >
              Registrate
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
