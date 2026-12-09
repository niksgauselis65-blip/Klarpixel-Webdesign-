import { z } from "zod"

/** Ein Schema für Client (React Hook Form) und Server (Server Action). */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { error: "Bitte geben Sie Ihren Namen ein." })
    .max(100, { error: "Der Name ist zu lang." }),
  email: z.email({ error: "Bitte geben Sie eine gültige E-Mail-Adresse ein." }),
  phone: z
    .string()
    .trim()
    .max(40, { error: "Die Telefonnummer ist zu lang." })
    .optional(),
  message: z
    .string()
    .trim()
    .min(10, { error: "Bitte schreiben Sie mindestens 10 Zeichen." })
    .max(5000, { error: "Die Nachricht ist zu lang." }),
  consent: z.boolean().refine((value) => value, {
    error: "Bitte stimmen Sie der Verarbeitung Ihrer Daten zu.",
  }),
  /** Honeypot gegen Spam-Bots: wird serverseitig geprüft und muss leer sein. */
  website: z.string().optional(),
})

export type ContactInput = z.input<typeof contactSchema>
export type ContactValues = z.output<typeof contactSchema>
