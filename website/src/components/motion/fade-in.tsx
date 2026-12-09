/**
 * Inhalt wird beim Scrollen „scharf gestellt“: Einblenden mit Unschärfe → klar.
 * Reines CSS (siehe `[data-fade]` in globals.css); ein einziger Beobachter
 * (`RevealOnScroll`) setzt `data-visible`, sobald das Element sichtbar wird.
 * Nur für Inhalte unterhalb des ersten Bildschirms (nicht für den LCP).
 * Ohne JavaScript macht ein <noscript>-Stil den Inhalt sofort sichtbar.
 */
export function FadeIn({
  children,
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode
  delay?: number
  className?: string
  as?: "div" | "li"
}) {
  return (
    <Tag
      data-fade=""
      className={className}
      style={
        delay
          ? ({ "--fade-delay": `${delay}s` } as React.CSSProperties)
          : undefined
      }
    >
      {children}
    </Tag>
  )
}
