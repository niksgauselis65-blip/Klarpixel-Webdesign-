import Link from "next/link"

import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-start px-4 py-24 sm:px-6">
      <p className="text-sm font-medium text-muted-foreground">Fehler 404</p>
      <h1 className="mt-2 text-4xl font-medium tracking-[-0.03em]">
        Seite nicht gefunden
      </h1>
      <p className="mt-4 text-muted-foreground">
        Die gesuchte Seite existiert nicht oder wurde verschoben.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">Zur Startseite</Link>
      </Button>
    </section>
  )
}
