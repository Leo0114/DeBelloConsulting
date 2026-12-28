import { z } from "zod";
import { topicIds } from "@/data/topics";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Escriba su nombre."),
  company: z.string().trim().min(2, "Escriba el nombre de su empresa."),
  email: z.email("Escriba un correo válido, como nombre@empresa.com."),
  topic: z.enum(topicIds, "Elija un tema."),
  message: z
    .string()
    .trim()
    .min(20, "Cuéntenos un poco más: al menos 20 caracteres.")
    .max(2000, "El mensaje admite hasta 2000 caracteres."),
});

export type ContactValues = z.infer<typeof contactSchema>;
