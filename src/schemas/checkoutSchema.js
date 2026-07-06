import { z } from "zod";

export const checkoutSchema = z.object({
  firstName: z.string().min(2, "Mínimo 2 caracteres"),
  lastName: z.string().min(2, "Mínimo 2 caracteres"),
  email: z.string().email("Email inválido"),
  phone: z.string().min(7, "Teléfono inválido"),
  address: z.string().min(5, "Dirección muy corta"),
  city: z.string().min(2, "Ciudad requerida"),
  zip: z.string().min(4, "Código postal inválido"),
});
