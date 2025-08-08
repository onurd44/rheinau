import Image from "next/image";
import Link from "next/link";
import ServiceCard from "@/components/ServiceCard";
import { SERVICES } from "@/lib/services";
import {
  FiBriefcase,
  FiEye,
  FiLayers,
  FiHome,
  FiCheckCircle,
  FiPhone,
  FiMessageCircle,
} from "react-icons/fi";

/**
 * Home page of Rheinau Gebäudedienste.
 *
 * Presents the hero section with a compelling headline, a services
 * overview and information about the company. Calls to action invite
 * visitors to get in touch by phone, WhatsApp or via the contact form.
 */
export default function HomePage() {
  const icons = [
    <FiBriefcase key="bueroreinigung" />,
    <FiEye key="glasreinigung" />,
    <FiLayers key="fassadenreinigung" />,
    <FiHome key="unterhaltsreinigung" />,
  ];
  return (
    <main>
      {/* Hero section */}
      <section className="relative w-full h-72 md:h-[450px] flex items-center justify-center text-center text-white">
        <Image
          src="/hero-bg.png"
          alt="Abstraktes Hintergrundbild"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 px-4">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Rheinau&nbsp;Gebäudedienste
          </h1>
          <p className="text-lg md:text-2xl mb-6">
            Ihre Experten für Gebäudereinigung in Köln, Bonn &amp; Düsseldorf
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <a
              href="tel:+4922198657472"
              className="px-6 py-3 bg-[var(--color-primary)] text-white rounded-md hover:bg-[var(--color-accent)]"
            >
              Anrufen
            </a>
            <a
              href="https://wa.me/4922198657472"
              className="px-6 py-3 bg-white text-[var(--color-primary)] rounded-md hover:bg-[var(--color-muted)]"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            <a
              href="#kontakt"
              className="px-6 py-3 bg-[var(--color-accent)] text-white rounded-md hover:bg-[var(--color-primary)]"
            >
              Angebot anfordern
            </a>
          </div>
        </div>
      </section>

      {/* Services overview */}
      <section className="container py-16">
        <h2 className="text-2xl md:text-3xl font-semibold mb-8 text-center">
          Unsere Leistungen
        </h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => (
            <ServiceCard
              key={service.slug}
              slug={service.slug}
              name={service.name}
              description={service.description}
              icon={icons[index]}
            />
          ))}
        </div>
      </section>

      {/* About section */}
      <section className="bg-[var(--color-muted)] py-16">
        <div className="container grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">
              Über uns
            </h2>
            <p className="mb-4 text-gray-700">
              Seit vielen Jahren steht Rheinau&nbsp;Gebäudedienste für
              Zuverlässigkeit, Qualität und Kundennähe. Als regionaler
              Gebäudereinigungsdienst wissen wir, worauf es unseren Kunden ankommt:
              gründliche Reinigung, transparente Kommunikation und flexible
              Einsatzzeiten.
            </p>
            <p className="text-gray-700">
              Unser Team besteht aus geschulten Fachkräften, die modernste
              Reinigungstechniken anwenden und sich regelmäßig weiterbilden. Wir
              arbeiten nachhaltig und umweltbewusst, um nicht nur Ihre Räume,
              sondern auch unsere Umwelt zu schützen.
            </p>
          </div>
          <div className="space-y-3">
            <div className="flex items-start">
              <FiCheckCircle className="text-[var(--color-primary)] mr-2 mt-1" />
              <p>Individuelle Reinigungskonzepte für jeden Bedarf</p>
            </div>
            <div className="flex items-start">
              <FiCheckCircle className="text-[var(--color-primary)] mr-2 mt-1" />
              <p>Zuverlässiges, geschultes Personal</p>
            </div>
            <div className="flex items-start">
              <FiCheckCircle className="text-[var(--color-primary)] mr-2 mt-1" />
              <p>Transparente Preise ohne versteckte Kosten</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="container py-16 text-center">
        <h2 className="text-2xl md:text-3xl font-semibold mb-4">
          Bereit für ein unverbindliches Angebot?
        </h2>
        <p className="mb-6 text-gray-700">
          Kontaktieren Sie uns noch heute und lassen Sie sich von unserem Service
          überzeugen.
        </p>
        <a
          href="/kontakt"
          className="inline-block px-8 py-4 bg-[var(--color-primary)] text-white rounded-md hover:bg-[var(--color-accent)]"
        >
          Jetzt anfragen
        </a>
      </section>

      {/* Floating CTA for mobile */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col space-y-2 md:hidden">
        <a
          href="tel:+4922198657472"
          className="flex items-center justify-center p-4 rounded-full shadow-lg bg-[var(--color-primary)] text-white"
        >
          <span className="sr-only">Anrufen</span>
          <FiPhone />
        </a>
        <a
          href="https://wa.me/4922198657472"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center p-4 rounded-full shadow-lg bg-[var(--color-accent)] text-white"
        >
          <span className="sr-only">WhatsApp schreiben</span>
          <FiMessageCircle />
        </a>
      </div>
    </main>
  );
}