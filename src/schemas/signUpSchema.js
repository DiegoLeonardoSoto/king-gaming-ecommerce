import { z } from "zod";

export const signUpSchema = z
  .object({
    firstName: z.string().min(1, "El nombre es obligatorio"),
    lastName: z.string().min(1, "El apellido es obligatorio"),
    email: z
      .string()
      .min(1, "El email es obligatorio")
      .email("Ingresá un email válido"),
    password: z
      .string()
      .min(1, "La contraseña es obligatoria")
      .min(6, "Mínimo 6 caracteres"),
    confirmPassword: z.string().min(1, "Confirmá tu contraseña"),
    address: z.string().min(1, "La dirección es obligatoria"),
    city: z.string().min(1, "La ciudad es obligatoria"),
    zipCode: z.string().min(1, "El código postal es obligatorio"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmPassword"],
  });
