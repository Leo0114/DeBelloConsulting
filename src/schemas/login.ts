import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("Escriba un correo válido, como nombre@empresa.com."),
  password: z.string().min(1, "Escriba su contraseña."),
});

export type LoginValues = z.infer<typeof loginSchema>;
