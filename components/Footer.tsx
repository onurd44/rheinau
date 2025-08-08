import Link from "next/link";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";

/**
 * Site footer component.
 *
 * Contains company contact details, quick navigation links and legal
 * information. The layout adapts to smaller screens by stacking the
 * content vertically. Icons aid recognition of contact methods.
 */
export default function Footer() {
  return (
    <footer className="bg-[var(--color-primary)] text-white py-10 mt-16">
      <div className="container grid md:grid-cols-3 gap-8">
        {/* Company information */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Rheinau&nbsp;Gebäudedienste</h3>
          <p className="flex items-start mb-2">
            <FiMapPin className="mr-2 mt-1" />
            Im Zollhafen 18,<br />50678 Köln
          </p>
          <p className="flex items-center mb-2">
            <FiPhone className="mr-2" />
            <a href="tel:+4922198657472" className="hover:underline">
              0221&nbsp;98657472
            </a>
          </p>
          <p className="flex items-center mb-2">
            <FiMail className="mr-2" />
            <a href="mailto:info@rheinau-fs.de" className="hover:underline">
              info@rheinau-fs.de
            </a>
          </p>
        </div>
        {/* Quick links */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Navigation</h4>
          <ul className="space-y-2">
            <li>
              <Link href="/" className="hover:underline">
                Startseite
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:underline">
                Leistungen
              </Link>
            </li>
            <li>
              <Link href="/kontakt" className="hover:underline">
                Kontakt
              </Link>
            </li>
            <li>
              <Link href="/impressum" className="hover:underline">
                Impressum
              </Link>
            </li>
            <li>
              <Link href="/datenschutz" className="hover:underline">
                Datenschutz
              </Link>
            </li>
          </ul>
        </div>
        {/* Opening hours */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Öffnungszeiten</h4>
          <ul className="space-y-1">
            <li>Montag – Freitag: 09:30 – 19:00 Uhr</li>
            <li>Samstag: 10:00 – 16:00 Uhr</li>
            <li>Sonntag: geschlossen</li>
          </ul>
        </div>
      </div>
      <div className="container text-center text-sm mt-8">
        <p>
          © {new Date().getFullYear()} Rheinau&nbsp;Gebäudedienste. Alle Rechte
          vorbehalten.
        </p>
      </div>
    </footer>
  );
}