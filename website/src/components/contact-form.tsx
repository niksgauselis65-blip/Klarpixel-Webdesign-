"use client"

import { useState } from "react"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { CircleCheck, LoaderCircle, Send } from "lucide-react"

import { sendContactMessage } from "@/app/actions/contact"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  contactSchema,
  type ContactInput,
  type ContactValues,
} from "@/lib/contact-schema"

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success">("idle")
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput, unknown, ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
      consent: false,
      website: "",
    },
  })

  async function onSubmit(values: ContactValues) {
    setServerError(null)
    const result = await sendContactMessage(values)

    if (result.ok) {
      reset()
      setStatus("success")
      return
    }

    for (const [field, messages] of Object.entries(result.fieldErrors ?? {})) {
      if (messages?.[0]) {
        setError(field as keyof ContactInput, { message: messages[0] })
      }
    }
    setServerError(result.message)
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex flex-col items-start gap-4 rounded-xl border bg-card p-8"
      >
        <CircleCheck className="size-8 text-primary" aria-hidden="true" />
        <p className="text-lg font-medium">Vielen Dank für Ihre Nachricht!</p>
        <p className="text-muted-foreground">
          Wir melden uns so schnell wie möglich bei Ihnen.
        </p>
        <Button variant="outline" onClick={() => setStatus("idle")}>
          Weitere Nachricht senden
        </Button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="kp-form grid gap-5"
      aria-describedby={serverError ? "form-error" : undefined}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name?.message}>
          <Input
            id="name"
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name")}
          />
        </Field>
        <Field id="email" label="E-Mail" error={errors.email?.message}>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
        </Field>
      </div>

      <Field
        id="phone"
        label="Telefon (optional)"
        error={errors.phone?.message}
      >
        <Input
          id="phone"
          type="tel"
          autoComplete="tel"
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? "phone-error" : undefined}
          {...register("phone")}
        />
      </Field>

      <Field id="message" label="Nachricht" error={errors.message?.message}>
        <Textarea
          id="message"
          rows={5}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
        />
      </Field>

      {/* Honeypot: für Menschen unsichtbar, Bots füllen es aus. */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="grid gap-2">
        <div className="flex items-start gap-3">
          <input
            id="consent"
            type="checkbox"
            className="mt-1 size-4 shrink-0 accent-primary"
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            {...register("consent")}
          />
          <Label htmlFor="consent" className="leading-snug font-normal">
            <span>
              Ich bin damit einverstanden, dass meine Angaben zur Bearbeitung
              meiner Anfrage verarbeitet werden. Details in der{" "}
              <Link
                href="/datenschutz"
                className="underline underline-offset-4"
              >
                Datenschutzerklärung
              </Link>
              .
            </span>
          </Label>
        </div>
        {errors.consent?.message && (
          <p id="consent-error" className="text-sm text-destructive">
            {errors.consent.message}
          </p>
        )}
      </div>

      {serverError && (
        <p id="form-error" role="alert" className="text-sm text-destructive">
          {serverError}
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="w-full sm:w-fit"
      >
        {isSubmitting ? (
          <LoaderCircle className="animate-spin" aria-hidden="true" />
        ) : (
          <Send aria-hidden="true" />
        )}
        Nachricht senden
      </Button>
    </form>
  )
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
