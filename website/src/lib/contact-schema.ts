import * as z from "zod/mini"

/**
 * Ein Schema für Client (React Hook Form) und Server (Server Action).
 * `zod/mini` ist die baumschüttelbare Variante von Zod mit identischer
 * Prüflogik: Im Browser landet nur, was das Formular wirklich braucht.
 */
export const contactSchema = z.object({
  name: z
    .string()
    .check(
      z.trim(),
      z.minLength(2, { error: "Bitte geben Sie Ihren Namen ein." }),
      z.maxLength(100, { error: "Der Name ist zu lang." }),
      z.regex(/^[^\r\n]*$/, { error: "Bitte nur eine Zeile." })
    ),
  email: z.email({ error: "Bitte geben Sie eine gültige E-Mail-Adresse ein." }),
  phone: z.optional(
    z
      .string()
      .check(
        z.trim(),
        z.maxLength(40, { error: "Die Telefonnummer ist zu lang." })
      )
  ),
  message: z
    .string()
    .check(
      z.trim(),
      z.minLength(10, { error: "Bitte schreiben Sie mindestens 10 Zeichen." }),
      z.maxLength(5000, { error: "Die Nachricht ist zu lang." })
    ),
  consent: z.boolean().check(
    z.refine((value) => value, {
      error: "Bitte stimmen Sie der Verarbeitung Ihrer Daten zu.",
    })
  ),
  /** Honeypot gegen Spam-Bots: wird serverseitig geprüft und muss leer sein. */
  website: z.optional(z.string()),
})

export type ContactInput = z.input<typeof contactSchema>
export type ContactValues = z.output<typeof contactSchema>
