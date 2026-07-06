import { z } from "zod";

export const checkoutSchema = z.object({
  address: z.string().min(5, "Dirección muy corta"),
  city: z.string().min(2, "Ciudad requerida"),
  zip: z.string().min(4, "Código postal inválido"),
  cardNumber: z
    .string()
    .min(1, "El número de tarjeta es obligatorio")
    .transform((val) => val.replace(/\s/g, ""))
    .pipe(z.string().regex(/^\d{16}$/, "Debe tener 16 dígitos")),
  cardName: z.string().min(2, "El nombre es obligatorio"),
  expiry: z
    .string()
    .min(1, "La fecha de vencimiento es obligatoria")
    .transform((val) => val.replace(/\D/g, ""))
    .pipe(
      z
        .string()
        .length(4, "Debe tener 4 dígitos")
        .regex(/^(0[1-9]|1[0-2])\d{2}$/, "Mes o año inválido"),
    ),
  cvv: z
    .string()
    .min(1, "El CVV es obligatorio")
    .regex(/^\d{3,4}$/, "Debe tener 3 o 4 dígitos"),
});
