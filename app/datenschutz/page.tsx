import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Datenschutz | Rheinau Gebäudedienste",
  description: "Datenschutzerklärung der Rheinau Gebäudedienste GmbH: Informationen zur Erhebung, Nutzung und Speicherung personenbezogener Daten.",
};

export default function DatenschutzPage() {
  return (
    <main className="container py-16">
      <h1 className="text-3xl font-bold mb-6">Datenschutzerklärung</h1>
      <p className="mb-4">
        Mit dieser Datenschutzerklärung informieren wir Sie über die Art, den
        Umfang und Zweck der Verarbeitung von personenbezogenen Daten (im
        Folgenden kurz „Daten“) innerhalb unseres Onlineangebots und der damit
        verbundenen Webseiten, Funktionen und Inhalte.
      </p>
      <h2 className="text-2xl font-semibold mb-2 mt-6">Verantwortlicher</h2>
      <p className="mb-4">
        Rheinau Gebäudedienste GmbH<br />Im Zollhafen 18<br />50678 Köln<br />E‑Mail: info@rheinau-fs.de
      </p>
      <h2 className="text-2xl font-semibold mb-2 mt-6">Erhebung und Speicherung personenbezogener Daten</h2>
      <p className="mb-4">
        Wir erheben und speichern personenbezogene Daten, wenn Sie uns diese im
        Rahmen einer Kontaktanfrage übermitteln. Dies betrifft insbesondere
        Ihren Namen, Ihre E‑Mail‑Adresse, Ihre Telefonnummer sowie weitere
        Angaben, die Sie im Nachrichtenfeld machen. Die Daten werden
        ausschließlich zur Bearbeitung Ihrer Anfrage verwendet.
      </p>
      <h2 className="text-2xl font-semibold mb-2 mt-6">Kontaktformular</h2>
      <p className="mb-4">
        Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre
        Angaben aus dem Formular inklusive der von Ihnen dort angegebenen
        Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von
        Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne
        Ihre Einwilligung weiter.
      </p>
      <h2 className="text-2xl font-semibold mb-2 mt-6">Server-Logfiles</h2>
      <p className="mb-4">
        Bei jedem Zugriff auf unsere Website werden automatisch Informationen
        allgemeiner Natur erfasst. Diese Informationen (Server-Logfiles)
        beinhalten z.&nbsp;B. den verwendeten Webbrowser, das Betriebssystem,
        den Domainnamen Ihres Internet Service Providers und ähnliches. Hierbei
        handelt es sich ausschließlich um Informationen, welche keine
        Rückschlüsse auf Ihre Person zulassen. Diese Informationen sind
        technisch notwendig, um von Ihnen angeforderte Inhalte von Webseiten
        korrekt auszuliefern und fallen zwingend bei Nutzung des Internets an.
      </p>
      <h2 className="text-2xl font-semibold mb-2 mt-6">Rechte der betroffenen Personen</h2>
      <p className="mb-4">
        Sie haben das Recht, jederzeit Auskunft über die bei uns gespeicherten
        personenbezogenen Daten zu erhalten. Ebenso haben Sie das Recht auf
        Berichtigung, Sperrung oder Löschung Ihrer personenbezogenen Daten,
        sofern dem keine gesetzliche Aufbewahrungspflicht entgegensteht. Bitte
        wenden Sie sich dazu an die im Impressum genannte
        Kontaktadresse.
      </p>
      <h2 className="text-2xl font-semibold mb-2 mt-6">Änderung dieser Datenschutzerklärung</h2>
      <p className="mb-4">
        Wir behalten uns vor, diese Datenschutzerklärung anzupassen, damit sie
        stets den aktuellen rechtlichen Anforderungen entspricht oder um
        Änderungen unserer Leistungen in der Datenschutzerklärung umzusetzen.
        Für Ihren erneuten Besuch gilt dann die neue Datenschutzerklärung.
      </p>
      <div className="text-sm text-gray-500">
        <p>
          Diese Vorlage dient als allgemeine Orientierung und erhebt keinen
          Anspruch auf Vollständigkeit. Bitte passen Sie die Inhalte an die
          tatsächlichen Abläufe Ihres Unternehmens an und lassen Sie die
          Datenschutzerklärung von einem Rechtsbeistand prüfen.
        </p>
      </div>
    </main>
  );
}