import type { Metadata } from "next"

import { siteConfig } from "@/config/site"

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  alternates: { canonical: "/datenschutz" },
}

// Datenschutzerklärung für Klarpixel Webdesign (Einzelunternehmen).
// Beschreibt, was die Seite tatsächlich tut: Hosting mit Server-Logs,
// Kontaktformular über Resend an ein Gmail-Postfach, selbst gehostete
// Schriften, keine Cookies, kein Tracking, Farbschema im localStorage.
// Ändert sich etwas daran (neuer Dienst, Analytics, Karten), hier anpassen.
// Hoster in src/config/site.ts eintragen, bevor die Seite online geht.
export default function DatenschutzPage() {
  const { name, address, contact, legal, url } = siteConfig
  const host = legal.hosting.name
    ? `${legal.hosting.name}, ${legal.hosting.address}`
    : null

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-4xl font-medium tracking-[-0.03em]">
        Datenschutzerklärung
      </h1>
      <p className="mt-4 text-muted-foreground">Stand: Dezember 2026</p>

      <div className="mt-10 grid gap-10 leading-relaxed [&_h2]:text-xl [&_h2]:font-medium [&_h3]:mt-5 [&_h3]:font-medium [&_li]:mt-1 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
        <section>
          <h2>1. Verantwortlicher</h2>
          <p>
            {legal.owner}
            <br />
            {name} ({legal.form})
            <br />
            {address.street}, {address.postalCode} {address.city}
            <br />
            Telefon: {contact.phoneDisplay}
            <br />
            E-Mail: <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
          <p>
            Ein Datenschutzbeauftragter ist nicht bestellt, da die gesetzlichen
            Voraussetzungen dafür nicht vorliegen.
          </p>
        </section>

        <section>
          <h2>2. Das Wichtigste in Kürze</h2>
          <ul>
            <li>
              Diese Website setzt keine Cookies und nutzt keine Analyse-,
              Tracking- oder Werbedienste.
            </li>
            <li>
              Schriften und alle anderen Dateien werden von unserem eigenen
              Server ausgeliefert. Es werden keine Inhalte von Google Fonts,
              YouTube, Karten- oder Social-Media-Diensten geladen.
            </li>
            <li>
              Personenbezogene Daten verarbeiten wir nur, wenn Sie die Seite
              aufrufen (Server-Protokolle) oder uns kontaktieren.
            </li>
          </ul>
        </section>

        <section>
          <h2>3. Hosting und Server-Protokolle</h2>
          <p>
            Diese Website wird bei einem externen Dienstleister betrieben
            {host ? (
              <>: {host}.</>
            ) : (
              <>
                {" "}
                <strong>
                  [Name und Anschrift des Hosters werden vor Veröffentlichung
                  ergänzt]
                </strong>
                .
              </>
            )}{" "}
            Mit ihm besteht ein Vertrag zur Auftragsverarbeitung nach Art. 28
            DSGVO.
          </p>
          <p>
            Bei jedem Aufruf speichert der Server automatisch Informationen, die
            Ihr Browser übermittelt (Server-Logfiles): IP-Adresse, Datum und
            Uhrzeit, aufgerufene Seite, übertragene Datenmenge, die zuvor
            besuchte Seite (Referrer), Browser und Betriebssystem.
          </p>
          <p>
            Diese Daten sind nötig, um die Website auszuliefern und ihre
            Sicherheit und Stabilität zu gewährleisten, etwa um Angriffe zu
            erkennen. Rechtsgrundlage ist unser berechtigtes Interesse nach Art.
            6 Abs. 1 lit. f DSGVO. Die Protokolle werden nach spätestens 14
            Tagen gelöscht, sofern sie nicht zur Aufklärung eines konkreten
            Vorfalls länger benötigt werden. Eine Zusammenführung mit anderen
            Daten findet nicht statt.
          </p>
        </section>

        <section>
          <h2>4. Kontaktformular, E-Mail und Telefon</h2>
          <p>
            Wenn Sie uns über das Kontaktformular schreiben, verarbeiten wir
            Ihren Namen, Ihre E-Mail-Adresse, Ihre Nachricht und, falls
            angegeben, Ihre Telefonnummer. Schreiben Sie uns eine E-Mail oder
            rufen Sie an, verarbeiten wir die Angaben, die Sie uns dabei
            mitteilen.
          </p>
          <p>
            Wir nutzen diese Daten ausschließlich, um Ihre Anfrage zu
            beantworten und gegebenenfalls ein Angebot zu erstellen.
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, wenn Ihre Anfrage
            auf einen Vertrag zielt, sonst unser berechtigtes Interesse an der
            Beantwortung von Anfragen (Art. 6 Abs. 1 lit. f DSGVO). Für das
            Kontaktformular holen wir zusätzlich Ihre Einwilligung ein (Art. 6
            Abs. 1 lit. a DSGVO), die Sie jederzeit mit Wirkung für die Zukunft
            widerrufen können.
          </p>
          <p>
            Ihre Angaben sind freiwillig. Ohne Name, E-Mail-Adresse und
            Nachricht können wir Ihre Anfrage über das Formular jedoch nicht
            bearbeiten.
          </p>

          <h3>Versand des Formulars</h3>
          <p>
            Damit Ihre Nachricht uns erreicht, wird sie über den E-Mail-Dienst{" "}
            {legal.emailService.name} ({legal.emailService.address}) versendet.
            Der Anbieter verarbeitet die Daten in unserem Auftrag auf Grundlage
            eines Vertrags nach Art. 28 DSGVO. Dabei können Daten in die USA
            übermittelt werden. Die Übermittlung stützt sich auf das EU-US Data
            Privacy Framework (Art. 45 DSGVO), soweit der Anbieter zertifiziert
            ist, und im Übrigen auf die Standardvertragsklauseln der
            EU-Kommission (Art. 46 Abs. 2 lit. c DSGVO).
          </p>

          <h3>E-Mail-Postfach</h3>
          <p>
            Anfragen per Formular und E-Mail gehen in unser Postfach bei Gmail.
            Anbieter ist {legal.mailbox.name}, {legal.mailbox.address}. Google
            kann Daten auch in den USA verarbeiten; die Übermittlung stützt sich
            auf das EU-US Data Privacy Framework und die
            Standardvertragsklauseln der EU-Kommission.
          </p>

          <h3>Speicherdauer</h3>
          <p>
            Wir löschen Ihre Anfrage, sobald sie abschließend bearbeitet ist und
            keine Rückfragen mehr zu erwarten sind, spätestens nach zwei Jahren.
            Kommt ein Auftrag zustande, bewahren wir geschäftliche Unterlagen so
            lange auf, wie es das Handels- und Steuerrecht verlangt (in der
            Regel sechs bis zehn Jahre).
          </p>
        </section>

        <section>
          <h2>5. Farbschema (hell oder dunkel)</h2>
          <p>
            Wählen Sie über den Schalter im Kopfbereich ein helles oder dunkles
            Farbschema, speichern wir diese Wahl im lokalen Speicher Ihres
            Browsers (localStorage), damit sie beim nächsten Besuch erhalten
            bleibt. Die Angabe verlässt Ihr Gerät nicht und wird nicht an uns
            übermittelt. Das Speichern ist für diese von Ihnen gewünschte
            Funktion unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG). Sie
            können die Angabe jederzeit über die Einstellungen Ihres Browsers
            löschen.
          </p>
        </section>

        <section>
          <h2>6. Verschlüsselung</h2>
          <p>
            Diese Website nutzt aus Sicherheitsgründen eine TLS-Verschlüsselung.
            Sie erkennen sie am Schloss-Symbol und an „https://“ in der
            Adresszeile Ihres Browsers.
          </p>
        </section>

        <section>
          <h2>7. Ihre Rechte</h2>
          <p>Sie haben jederzeit das Recht auf:</p>
          <ul>
            <li>Auskunft über Ihre gespeicherten Daten (Art. 15 DSGVO)</li>
            <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
            <li>Löschung (Art. 17 DSGVO)</li>
            <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
            <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
            <li>
              Widerruf einer erteilten Einwilligung mit Wirkung für die Zukunft
              (Art. 7 Abs. 3 DSGVO)
            </li>
          </ul>
          <p>
            <strong>Widerspruchsrecht:</strong> Verarbeiten wir Daten auf
            Grundlage unseres berechtigten Interesses (Art. 6 Abs. 1 lit. f
            DSGVO), können Sie dem aus Gründen, die sich aus Ihrer besonderen
            Situation ergeben, jederzeit widersprechen (Art. 21 DSGVO).
          </p>
          <p>
            Für alle Anliegen genügt eine formlose Nachricht an{" "}
            <a href={`mailto:${contact.email}`}>{contact.email}</a>.
          </p>
          <p>
            Sie haben außerdem das Recht, sich bei einer
            Datenschutz-Aufsichtsbehörde zu beschweren (Art. 77 DSGVO).
            Zuständig für uns ist die Landesbeauftragte für Datenschutz und
            Informationsfreiheit Nordrhein-Westfalen, Kavalleriestraße 2–4,
            40213 Düsseldorf.
          </p>
        </section>

        <section>
          <h2>8. Keine automatisierten Entscheidungen</h2>
          <p>
            Wir treffen keine Entscheidungen, die ausschließlich auf einer
            automatisierten Verarbeitung einschließlich Profiling beruhen (Art.
            22 DSGVO).
          </p>
        </section>

        <section>
          <h2>9. Änderungen</h2>
          <p>
            Wir passen diese Datenschutzerklärung an, wenn sich die Website oder
            die rechtlichen Vorgaben ändern. Es gilt die jeweils aktuelle
            Fassung auf {url.replace(/^https?:\/\//, "")}/datenschutz.
          </p>
        </section>
      </div>
    </article>
  )
}
