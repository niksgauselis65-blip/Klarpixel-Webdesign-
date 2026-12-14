/**
 * Leistungen von Klarpixel: Grundlage für die Übersicht (/leistungen), die
 * Detailseiten (/leistungen/[slug]), die Startseite und den Footer.
 * Nur Aussagen, die Klarpixel wirklich einlöst: keine Preise, keine
 * Platzierungsversprechen, keine erfundenen Zahlen.
 */
export type Service = {
  slug: "webdesign" | "entwicklung" | "seo-grundlagen" | "betreuung"
  /** Kurzer Name (Karten, Navigation, Brotkrumen) */
  title: string
  /** Seitentitel für Google (ohne Firmenname, der kommt aus dem Template) */
  metaTitle: string
  /** Meta-Beschreibung, 120–160 Zeichen */
  description: string
  /** Überschrift der Detailseite (h1) */
  heading: string
  /** Einleitung unter der h1 */
  lead: string
  /** Text auf den Karten (Startseite, Übersicht) */
  teaser: string
  /** Was dazugehört */
  includes: { title: string; text: string }[]
  /** Optionaler Hinweis, ehrlich und ohne Versprechen */
  note?: { title: string; text: string }
}

export const services: Service[] = [
  {
    slug: "webdesign",
    title: "Webdesign",
    metaTitle: "Webdesign in Greven und im Münsterland",
    description:
      "Individuelles Webdesign aus Greven: Farben, Schrift und Aufbau entstehen für Ihr Unternehmen, statt aus einer Vorlage. Klar, mobil und auf Anfragen ausgelegt.",
    heading: "Webdesign, das zu Ihrem Unternehmen passt",
    lead: "Wir gestalten Ihre Website von Grund auf. Farben, Schrift und Aufbau entstehen für Ihr Unternehmen, nicht aus einer Vorlage von der Stange.",
    teaser:
      "Ein Design, das zu Ihrem Unternehmen passt, statt einer Vorlage von der Stange. Farben, Schrift und Aufbau entstehen für Sie, klar strukturiert, damit Besucher sofort finden, was sie suchen.",
    includes: [
      {
        title: "Aufbau und Seitenstruktur",
        text: "Wir legen fest, welche Seiten es gibt, was auf ihnen steht und in welcher Reihenfolge. Besucher finden so ohne Umwege, was sie suchen.",
      },
      {
        title: "Gestaltung in Ihrer Marke",
        text: "Farben und Schrift passend zu Ihrem Logo und Ihrem Auftritt. Gibt es noch keine festen Farben, schlagen wir welche vor.",
      },
      {
        title: "Entwürfe vor der Umsetzung",
        text: "Sie sehen die Gestaltung für Smartphone und Desktop und stimmen sie mit uns ab, bevor eine Zeile Code entsteht.",
      },
      {
        title: "Klare Wege zur Anfrage",
        text: "Telefonnummer, Kontaktformular und Adresse stehen dort, wo Ihre Kunden sie suchen. Jede Seite führt zu einem nächsten Schritt.",
      },
      {
        title: "Gut lesbar für alle",
        text: "Ausreichende Kontraste, klare Schriftgrößen und eine Struktur, die auch mit Tastatur und Screenreader funktioniert.",
      },
    ],
  },
  {
    slug: "entwicklung",
    title: "Entwicklung",
    metaTitle: "Website-Entwicklung ohne Baukasten",
    description:
      "Websites mit moderner Technik statt Baukasten: schnell geladen, fürs Smartphone gebaut, auf allen Geräten getestet und datenschutzfreundlich umgesetzt.",
    heading: "Entwicklung: schnell, stabil, ohne Baukasten",
    lead: "Wir setzen Ihre Website mit moderner Web-Technik um. Ohne Baukasten-Ballast und ohne Sammlung von Erweiterungen, die ständig Updates brauchen.",
    teaser:
      "Moderne, saubere Technik ohne Baukasten-Ballast. Ihre Website lädt schnell und läuft stabil.",
    includes: [
      {
        title: "Fürs Smartphone gebaut",
        text: "Die meisten Besucher kommen mit dem Handy. Wir entwickeln zuerst dafür und testen auf Smartphone, Tablet und Desktop.",
      },
      {
        title: "Kurze Ladezeiten",
        text: "Jede Website wird mit Google Lighthouse geprüft. Unser Ziel sind mindestens 95 von 100 Punkten in allen Kategorien.",
      },
      {
        title: "Kontaktformular ins Postfach",
        text: "Anfragen kommen direkt per E-Mail bei Ihnen an. Eingaben werden geprüft, eine einfache Spam-Sperre ist eingebaut.",
      },
      {
        title: "Datenschutz von Anfang an",
        text: "Schriften werden selbst ausgeliefert, keine Tracker ohne Einwilligung. Seiten für Impressum und Datenschutzerklärung gehören dazu.",
      },
      {
        title: "Sicher eingestellt",
        text: "Verschlüsselte Verbindung, Schutz vor dem Einbetten in fremde Seiten und keine Zugangsdaten im Browser.",
      },
    ],
  },
  {
    slug: "seo-grundlagen",
    title: "SEO-Grundlagen",
    metaTitle: "SEO-Grundlagen für Ihre Website",
    description:
      "Struktur, Seitentitel, strukturierte Daten, Sitemap und schnelle Ladezeiten: die technischen Grundlagen, damit Google Ihre Website versteht.",
    heading: "SEO-Grundlagen, damit Google Ihre Website versteht",
    lead: "Wir legen die technischen Grundlagen, die Suchmaschinen brauchen, um Ihre Website richtig einzuordnen. Bei jeder Website, ohne Aufpreis-Paket.",
    teaser:
      "Struktur, Seitentitel, strukturierte Daten und Sitemap, damit Google Ihre Website versteht.",
    includes: [
      {
        title: "Saubere Struktur",
        text: "Eine Hauptüberschrift pro Seite, sinnvolle Zwischenüberschriften und eine Seite pro Thema. So erkennt Google, worum es geht.",
      },
      {
        title: "Seitentitel und Beschreibungen",
        text: "Jede Seite bekommt einen eigenen Titel und eine Beschreibung, mit den Worten, mit denen Ihre Kunden suchen.",
      },
      {
        title: "Strukturierte Daten",
        text: "Name, Adresse und Kontakt Ihres Unternehmens in einer Form, die Suchmaschinen direkt lesen können.",
      },
      {
        title: "Sitemap und robots.txt",
        text: "Ein Verzeichnis aller Seiten, damit Suchmaschinen nichts übersehen.",
      },
      {
        title: "Tempo und Mobilansicht",
        text: "Schnelle Ladezeiten und eine gute Darstellung auf dem Smartphone fließen in die Bewertung durch Google mit ein.",
      },
    ],
    note: {
      title: "Ehrlich gesagt",
      text: "Wie weit oben Sie erscheinen, hängt zusätzlich von Ihren Inhalten und vom Wettbewerb ab. Feste Platzierungen kann seriös niemand versprechen, auch wir nicht.",
    },
  },
  {
    slug: "betreuung",
    title: "Betreuung",
    metaTitle: "Website-Betreuung und Pflege",
    description:
      "Auch nach dem Start ansprechbar: Änderungen an Inhalten, technische Updates und neue Seiten. Ein fester Ansprechpartner aus Greven für Ihre Website.",
    heading: "Betreuung nach dem Start",
    lead: "Ihre Website ist nach dem Start nicht fertig, Ihr Unternehmen entwickelt sich weiter. Wir bleiben ansprechbar und kümmern uns um Änderungen und Technik.",
    teaser:
      "Auch nach dem Start bleiben wir ansprechbar: für Änderungen an Inhalten, technische Updates und neue Seiten. Ihre Website wächst mit Ihrem Unternehmen.",
    includes: [
      {
        title: "Änderungen an Inhalten",
        text: "Neue Öffnungszeiten, ein anderes Foto, ein aktualisiertes Angebot: Sie sagen Bescheid, wir passen es an.",
      },
      {
        title: "Technische Updates",
        text: "Wir halten die Technik aktuell, damit Ihre Website sicher und schnell bleibt.",
      },
      {
        title: "Neue Seiten und Funktionen",
        text: "Eine neue Leistung, eine Stellenanzeige, eine Seite für Referenzen: Die Website wächst mit Ihrem Unternehmen.",
      },
      {
        title: "Ein fester Ansprechpartner",
        text: "Kein Ticketsystem, keine Warteschleife. Sie wissen, wen Sie anrufen.",
      },
    ],
  },
]

export function getService(slug: string) {
  return services.find((s) => s.slug === slug)
}
