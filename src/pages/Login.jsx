import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
} from "firebase/auth";
import { auth } from "@/services/firebase";
import { createUserProfile } from "@/services/createUserProfile";
import { sileo } from "sileo";
import { IconBrandGoogle } from "@tabler/icons-react";
import { loginSchema } from "@/schemas/loginSchema";
import FormField from "@/components/ui/FormField";
import Button from "@/components/ui/Button";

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
      const result = await signInWithPopup(auth, provider);
      await createUserProfile(result.user.uid, {
        firstName: result._tokenResponse?.firstName || "",
        lastName: result._tokenResponse?.lastName || "",
        email: result.user.email,
      });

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
        {/* ── Logo ── */}
        <div className="flex justify-center mb-10">
          <Link to="/">
            <img
              src="/assets/logo-color.svg"
              alt="King Gaming"
              className="w-48"
            />
          </Link>
        </div>

        {/* ── Form ── */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white rounded-lg p-8"
        >
          <h2 className="font-heading text-2xl text-background text-center mb-8">
            INICIAR SESION
          </h2>

          {/* ── Email ── */}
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

          {/* ── Password ── */}
          <div className="mb-6">
            <FormField
              label="Contraseña"
              name="password"
              type="password"
              placeholder="••••••"
              autoComplete="current-password"
              register={register}
              error={errors.password}
            />
          </div>

          {/* ── Submit ── */}
          <Button type="submit" disabled={isSubmitting} fullWidth className="mb-0">
            {isSubmitting ? "Iniciando sesión..." : "INICIAR SESION"}
          </Button>

          {/* ── Divider ── */}
          <div className="flex items-center gap-4 my-6">
            <hr className="flex-1 border-text-secondary/20" />
            <span className="text-xs text-text-secondary font-body uppercase">
              o
            </span>
            <hr className="flex-1 border-text-secondary/20" />
          </div>

          {/* ── Google ── */}
          <Button
            type="button"
            variant="secondary"
            fullWidth
            onClick={handleGoogleLogin}
          >
            <IconBrandGoogle size={20} />
            Iniciar con Google
          </Button>

          {/* ── Register link ── */}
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
