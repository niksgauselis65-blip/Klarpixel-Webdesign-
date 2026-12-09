"use server"

import * as z from "zod/mini"

import { siteConfig } from "@/config/site"
import { contactSchema } from "@/lib/contact-schema"

export type ContactResult =
  | { ok: true }
  | { ok: false; message: string; fieldErrors?: Record<string, string[]> }

/**
 * Versendet eine Kontaktanfrage per E-Mail über die HTTP-API von Resend
 * (kein SDK, keine Datenbank). Anderen Anbieter? Nur `sendMail` austauschen.
 */
export async function sendContactMessage(
  input: unknown
): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(input)

  if (!parsed.success) {
    return {
      ok: false,
      message: "Bitte prüfen Sie Ihre Eingaben.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    }
  }

  // Honeypot ausgefüllt: so tun, als wäre alles gut, aber nichts senden.
  if (parsed.data.website) {
    return { ok: true }
  }

  const { name, email, phone, message } = parsed.data
  const text = [
    `Name: ${name}`,
    `E-Mail: ${email}`,
    phone ? `Telefon: ${phone}` : null,
    "",
    message,
  ]
    .filter((line) => line !== null)
    .join("\n")

  try {
    await sendMail({
      subject: `Neue Anfrage über ${siteConfig.shortName}-Website von ${name}`,
      replyTo: email,
      text,
    })
    return { ok: true }
  } catch (error) {
    console.error("Kontaktformular: Versand fehlgeschlagen", error)
    return {
      ok: false,
      message: `Die Nachricht konnte nicht gesendet werden. Bitte schreiben Sie uns direkt an ${siteConfig.contact.email}.`,
    }
  }
}

async function sendMail({
  subject,
  replyTo,
  text,
}: {
  subject: string
  replyTo: string
  text: string
}) {
  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL ?? siteConfig.contact.email
  const from = process.env.CONTACT_FROM_EMAIL

  // Ohne Zugangsdaten in der Entwicklung, oder mit CONTACT_DRY_RUN=1 (Tests):
  // nur protokollieren, nicht senden.
  if (process.env.CONTACT_DRY_RUN === "1" || !apiKey || !from) {
    if (
      process.env.CONTACT_DRY_RUN === "1" ||
      process.env.NODE_ENV !== "production"
    ) {
      console.info("[Kontaktformular – Entwicklung, kein Versand]\n" + text)
      return
    }
    throw new Error("RESEND_API_KEY oder CONTACT_FROM_EMAIL fehlt.")
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, to, reply_to: replyTo, subject, text }),
  })

  if (!response.ok) {
    throw new Error(`Resend antwortete mit ${response.status}`)
  }
}
