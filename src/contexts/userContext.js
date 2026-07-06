import { createContext } from "react";
import { useContext } from "react";

export const userContext = createContext(null);

export function useUserContext() {
  const context = useContext(userContext);
  if (!context) {
    throw new Error("useUserContext must be used within a UserContextProvider");
  }
  return context;
}
