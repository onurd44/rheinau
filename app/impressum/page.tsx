import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Impressum | Rheinau Gebäudedienste",
  description: "Rechtliche Angaben und Impressum der Rheinau Gebäudedienste GmbH. Ansprechpartner, Unternehmensdaten und rechtliche Hinweise.",
};

export default function ImpressumPage() {
  return (
    <main className="container py-16">
      <h1 className="text-3xl font-bold mb-6">Impressum</h1>
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold mb-2">Angaben gemäß § 5 TMG</h2>
          <p>Rheinau Gebäudedienste GmbH</p>
          <p>Im Zollhafen 18</p>
          <p>50678 Köln</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-1">Vertreten durch:</h3>
          <p>Max Mustermann (Geschäftsführer)</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-1">Kontakt</h3>
          <p>Telefon: 0221&nbsp;98657472</p>
          <p>E‑Mail: info@rheinau-fs.de</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-1">Registereintrag</h3>
          <p>Eintragung im Handelsregister.</p>
          <p>Registergericht: Amtsgericht Köln</p>
          <p>Registernummer: HRB 123456</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-1">Umsatzsteuer-ID</h3>
          <p>Umsatzsteuer-Identifikationsnummer gemäß §27a Umsatzsteuergesetz:</p>
          <p>DE123456789</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-1">Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h3>
          <p>Max Mustermann</p>
          <p>Im Zollhafen 18</p>
          <p>50678 Köln</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-1">EU-Streitschlichtung</h3>
          <p>
            Die Europäische Kommission stellt eine Plattform zur Online-
            Streitbeilegung (OS) bereit: <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer" className="text-[var(--color-primary)] underline">https://ec.europa.eu/consumers/odr</a>.
            Unsere E‑Mail-Adresse finden Sie oben im Impressum.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-1">Verbraucher­streit­beilegung/Universal­schlichtungs­stelle</h3>
          <p>
            Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren
            vor einer Verbraucher­schlichtungs­stelle teilzunehmen.
          </p>
        </div>
        <div className="text-sm text-gray-500">
          <p>
            Alle Angaben ohne Gewähr. Bitte überprüfen und aktualisieren Sie diese
            Informationen entsprechend den tatsächlichen Unternehmensdaten.
          </p>
        </div>
      </section>
    </main>
  );
}