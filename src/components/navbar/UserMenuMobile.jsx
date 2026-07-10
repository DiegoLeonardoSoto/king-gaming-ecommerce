import { Link, useLocation, useNavigate } from "react-router-dom";
import { IconUser, IconUserOff } from "@tabler/icons-react";
import { useUserContext } from "@/contexts/userContext";
import { signOut } from "firebase/auth";
import { auth } from "@/services/firebase";
import { sileo } from "sileo";

export default function UserMenuMobile({ onClose }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isLoggedIn } = useUserContext();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      sileo.success({
        title: "Sesión cerrada",
        description: "Volvé cuando quieras.",
      });
      onClose();
      navigate("/");
    } catch {
      sileo.error({
        title: "Error",
        description: "No se pudo cerrar sesión.",
      });
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="p-4 border-t border-text-secondary/20">
        <div className="flex items-center gap-2 mb-4 text-text-secondary">
          <IconUserOff size={18} stroke={2} />
          <span className="text-sm font-body">No iniciaste sesión</span>
        </div>
        <div className="flex flex-col gap-2">
          <Link
            to="/login"
            state={{ from: location.pathname }}
            onClick={onClose}
            className="w-full text-center py-2 bg-background text-white rounded-md font-heading uppercase text-sm font-semibold tracking-wide hover:bg-brand transition-colors duration-200"
          >
            INICIAR SESIÓN
          </Link>
          <Link
            to="/signup"
            state={{ from: location.pathname }}
            onClick={onClose}
            className="w-full text-center py-2 border-2 border-background text-background rounded-md font-heading uppercase text-sm font-semibold tracking-wide hover:border-brand hover:text-brand transition-colors duration-200"
          >
            REGISTRARSE
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 border-t border-text-secondary/20">
      <div className="flex items-center gap-2 mb-4 text-background">
        <IconUser size={18} stroke={2} />
        <span className="font-heading font-semibold text-sm">
          {user.firstName}
        </span>
      </div>
      <div className="flex flex-col gap-2">
        <Link
          to="/profile"
          onClick={onClose}
          className="w-full text-center py-2 bg-background text-white rounded-md font-heading uppercase text-sm font-semibold tracking-wide hover:bg-brand transition-colors duration-200"
        >
          VER PERFIL
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full text-center py-2 border-2 border-background text-background rounded-md font-heading uppercase text-sm font-semibold tracking-wide hover:border-brand hover:text-brand transition-colors duration-200 cursor-pointer"
        >
          CERRAR SESIÓN
        </button>
      </div>
    </div>
  );
}
