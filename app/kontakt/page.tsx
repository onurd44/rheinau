import { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { FiPhone, FiMail, FiMapPin, FiMessageCircle } from "react-icons/fi";

export const metadata: Metadata = {
  title: "Kontakt | Rheinau Gebäudedienste",
  description: "Kontaktieren Sie Rheinau Gebäudedienste für Ihr individuelles Reinigungsangebot. Telefon, E‑Mail und Kontaktformular.",
};

export default function KontaktPage() {
  return (
    <main className="container py-16" id="kontakt">
      <h1 className="text-3xl font-bold mb-6">Kontakt</h1>
      <div className="grid md:grid-cols-2 gap-10">
        {/* Contact details */}
        <div className="space-y-4">
          <p className="flex items-start">
            <FiMapPin className="mr-2 mt-1 text-[var(--color-primary)]" />
            Im Zollhafen 18, 50678 Köln
          </p>
          <p className="flex items-center">
            <FiPhone className="mr-2 text-[var(--color-primary)]" />
            <a href="tel:+4922198657472" className="hover:underline">
              0221&nbsp;98657472
            </a>
          </p>
          <p className="flex items-center">
            <FiMail className="mr-2 text-[var(--color-primary)]" />
            <a href="mailto:info@rheinau-fs.de" className="hover:underline">
              info@rheinau-fs.de
            </a>
          </p>
          <p className="flex items-center">
            <FiMessageCircle className="mr-2 text-[var(--color-primary)]" />
            <a
              href="https://wa.me/4922198657472"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              WhatsApp schreiben
            </a>
          </p>
          <div>
            <h2 className="text-xl font-semibold mt-6 mb-2">Öffnungszeiten</h2>
            <ul className="space-y-1">
              <li>Montag – Freitag: 09:30 – 19:00 Uhr</li>
              <li>Samstag: 10:00 – 16:00 Uhr</li>
              <li>Sonntag: geschlossen</li>
            </ul>
          </div>
        </div>
        {/* Contact form */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Schreiben Sie uns</h2>
          <ContactForm />
        </div>
      </div>
    </main>
  );
}