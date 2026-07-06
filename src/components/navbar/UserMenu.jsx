import { Link, useLocation, useNavigate } from "react-router-dom";
import { IconUser, IconUserOff } from "@tabler/icons-react";
import { useUserContext } from "@/contexts/userContext";
import { signOut } from "firebase/auth";
import { auth } from "@/services/firebase";
import { sileo } from "sileo";

export default function UserMenu() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useUserContext();
  const isLoggedIn = !!user;

  const handleLogout = async () => {
    try {
      await signOut(auth);
      sileo.success({
        title: "Sesión cerrada",
        description: "Volvé cuando quieras.",
      });
      navigate("/");
    } catch {
      sileo.error({
        title: "Error",
        description: "No se pudo cerrar sesión.",
      });
    }
  };

  return (
    <div className="relative group">
      <div
        className={` grid place-items-center rounded-full transition-colors duration-200 cursor-pointer hover:bg-brand hover:text-white group-hover:bg-brand group-hover:text-white ${
          isLoggedIn ? "bg-surface text-background py-2 px-4" : "w-10 p-2 "
        }`}
      >
        {isLoggedIn ? (
          <span className="flex gap-2 justify-center items-center">
            {user.firstName} <IconUser className="h-5" />
          </span>
        ) : (
          <IconUserOff />
        )}
      </div>

      {!isLoggedIn && (
        <div className="absolute right-0 top-full mt-3 w-56 bg-white rounded-lg shadow-lg border border-text-secondary/20 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
          <div className="p-4">
            <p className="text-sm text-background/70 mb-4 font-body text-center">
              Todavia no iniciaste sesion
            </p>
            <div className="flex flex-col gap-2">
              <Link
                to="/login"
                state={{ from: location.pathname }}
                className="w-full text-center py-2 px-4 bg-background text-white rounded-md font-heading uppercase text-sm font-semibold tracking-wide hover:bg-brand transition-colors duration-200"
              >
                INICIAR SESION
              </Link>
              <Link
                to="/signup"
                state={{ from: location.pathname }}
                className="w-full text-center py-2 px-4 border-2 border-background text-background rounded-md font-heading uppercase text-sm font-semibold tracking-wide hover:border-brand hover:text-brand transition-colors duration-200"
              >
                REGISTRARSE
              </Link>
            </div>
          </div>
        </div>
      )}

      {isLoggedIn && (
        <div className="absolute right-0 top-full mt-3 w-56 bg-white rounded-lg shadow-lg border border-text-secondary/20 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
          <div className="p-4">
            <div className="flex flex-col gap-2">
              <Link
                to="/profile"
                className="w-full text-center py-2 px-4 bg-background text-white rounded-md font-heading uppercase text-sm font-semibold tracking-wide hover:bg-brand transition-colors duration-200"
              >
                VER PERFIL
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="w-full text-center py-2 px-4 border-2 border-background text-background rounded-md font-heading uppercase text-sm font-semibold tracking-wide hover:border-brand hover:text-brand transition-colors duration-200 cursor-pointer"
              >
                CERRAR SESION
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
