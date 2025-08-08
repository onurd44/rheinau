import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ServiceCard from "@/components/ServiceCard";
import { SERVICES } from "@/lib/services";
import { FiChevronRight } from "react-icons/fi";

export const metadata: Metadata = {
  title: "Gebäudereinigung Köln | Rheinau Gebäudedienste",
  description:
    "Professionelle Gebäudereinigung in Köln: Büroreinigung, Fensterreinigung, Fassadenreinigung und Unterhaltsreinigung. Jetzt unverbindliches Angebot anfordern!",
};

export default function GebaeudereinigungKoelnPage() {
  return (
    <main>
      {/* Hero section */}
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
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Gebäudereinigung Köln
          </h1>
          <p className="text-lg md:text-2xl mb-6">
            Sauberkeit und Service auf höchstem Niveau – direkt aus Ihrer Region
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

      {/* Intro */}
      <section className="container py-16">
        <h2 className="text-2xl md:text-3xl font-semibold mb-4">
          Ihr Partner für Gebäudereinigung in Köln
        </h2>
        <p className="mb-6 text-gray-700">
          Als regionales Unternehmen kennen wir die besonderen Anforderungen unserer
          Kunden in Köln und Umgebung. Ob Bürokomplex, Praxis, Ladenlokal oder
          privates Objekt – wir sorgen für hygienische Sauberkeit und ein
          gepflegtes Erscheinungsbild. Unsere Fachkräfte sind geschult und
          arbeiten zuverlässig sowie diskret.
        </p>
        <p className="text-gray-700">
          Von der täglichen Unterhaltsreinigung über streifenfreie Glasreinigung
          bis hin zur gründlichen Fassadenpflege bieten wir Ihnen ein
          maßgeschneidertes Leistungspaket. Gerne beraten wir Sie persönlich und
          erstellen ein individuelles Angebot.
        </p>
      </section>

      {/* Services overview */}
      <section className="container py-12 bg-[var(--color-muted)] rounded-lg">
        <h3 className="text-xl md:text-2xl font-semibold mb-8 text-center">
          Unsere Leistungen
        </h3>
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

      {/* Call to action */}
      <section className="container py-16 text-center">
        <h3 className="text-2xl font-semibold mb-4">
          Bereit für eine saubere Lösung?
        </h3>
        <p className="mb-6 text-gray-700">
          Kontaktieren Sie uns noch heute und vereinbaren Sie einen Termin. Wir
          freuen uns auf Ihre Anfrage!
        </p>
        <a
          href="#kontakt"
          className="inline-block px-8 py-4 bg-[var(--color-primary)] text-white rounded-md hover:bg-[var(--color-accent)]"
        >
          Jetzt Angebot anfordern
        </a>
      </section>
    </main>
  );
}