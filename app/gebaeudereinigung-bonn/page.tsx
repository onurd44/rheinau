import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ServiceCard from "@/components/ServiceCard";
import { SERVICES } from "@/lib/services";
import { FiChevronRight } from "react-icons/fi";

export const metadata: Metadata = {
  title: "Gebäudereinigung Bonn | Rheinau Gebäudedienste",
  description:
    "Professionelle Gebäudereinigung in Bonn: Büroreinigung, Fensterreinigung, Fassadenreinigung und Unterhaltsreinigung. Jetzt unverbindliches Angebot anfordern!",
};

export default function GebaeudereinigungBonnPage() {
  return (
    <main>
      <section className="relative w-full h-64 md:h-96 flex items-center justify-center text-center text-white">
        <Image
          src="/hero-bg.png"
          alt="Abstraktes Hintergrundbild"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 px-4">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Gebäudereinigung Bonn</h1>
          <p className="text-lg md:text-2xl mb-6">
            Zuverlässige Reinigungslösungen für Bonner Unternehmen und Haushalte
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <a
              href="tel:+4922198657472"
              className="px-6 py-3 bg-[var(--color-primary)] text-white rounded-md hover:bg-[var(--color-accent)]"
            >
              Jetzt anrufen
            </a>
            <a
              href="#kontakt"
              className="px-6 py-3 bg-white text-[var(--color-primary)] rounded-md hover:bg-[var(--color-muted)]"
            >
              Angebot anfordern
            </a>
          </div>
        </div>
      </section>
      <section className="container py-16">
        <h2 className="text-2xl md:text-3xl font-semibold mb-4">
          Ihr Partner für Gebäudereinigung in Bonn
        </h2>
        <p className="mb-6 text-gray-700">
          Mit unserem Standort in der Nähe betreuen wir Kunden in Bonn und den
          umliegenden Ortschaften. Egal, ob Sie eine kleine Arztpraxis, ein
          mittelständisches Büro oder eine große Gewerbefläche besitzen – unser
          Team sorgt für makellose Sauberkeit.
        </p>
        <p className="text-gray-700">
          Profitieren Sie von unserer Erfahrung in der Unterhaltsreinigung,
          Fensterreinigung und Fassadenreinigung. Wir bieten flexible
          Reinigungsintervalle und passen uns Ihren Öffnungszeiten an.
        </p>
      </section>
      <section className="container py-12 bg-[var(--color-muted)] rounded-lg">
        <h3 className="text-xl md:text-2xl font-semibold mb-8 text-center">Unsere Leistungen</h3>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <ServiceCard
              key={service.slug}
              slug={service.slug}
              name={service.name}
              description={service.description}
              icon={<FiChevronRight />}
            />
          ))}
        </div>
      </section>
      <section className="container py-16 text-center">
        <h3 className="text-2xl font-semibold mb-4">Lassen Sie uns starten!</h3>
        <p className="mb-6 text-gray-700">
          Wir erstellen Ihnen gerne ein Angebot für Ihre Reinigungsanforderungen in
          Bonn. Kontaktieren Sie uns für ein unverbindliches Gespräch.
        </p>
        <a
          href="#kontakt"
          className="inline-block px-8 py-4 bg-[var(--color-primary)] text-white rounded-md hover:bg-[var(--color-accent)]"
        >
          Anfrage senden
        </a>
      </section>
    </main>
  );
}