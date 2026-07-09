import { z } from "zod";

export const checkoutSchema = z.object({
  address: z.string().min(5, "Dirección muy corta"),
  city: z.string().min(2, "Ciudad requerida"),
  zip: z
    .string()
    .min(1, "El código postal es obligatorio")
    .regex(/^\d{4}$/, "Debe tener 4 dígitos"),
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
    )
    .refine(
      (val) => {
        const month = parseInt(val.slice(0, 2), 10);
        const year = 2000 + parseInt(val.slice(2), 10);
        const now = new Date();
        const currentYear = now.getFullYear();
        const currentMonth = now.getMonth() + 1;
        // La tarjeta es válida hasta el ÚLTIMO día del mes de vencimiento
        return year > currentYear || (year === currentYear && month >= currentMonth);
      },
      { message: "La tarjeta está vencida" },
    ),
  cvv: z
    .string()
    .min(1, "El CVV es obligatorio")
    .regex(/^\d{3}$/, "Debe tener 3 dígitos"),
});
