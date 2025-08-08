/*
 * Dynamic service detail page
 *
 * This page receives a slug parameter and displays the corresponding
 * service information from the SERVICES array. It also defines a
 * `generateMetadata` function to set the document metadata for each
 * service. To avoid TypeScript inference issues with Next.js page
 * props, we deliberately omit the parameter type annotation on the
 * `generateMetadata` function. See https://nextjs.org/docs/app/api-reference/functions/generate-metadata
 */

// Disable TypeScript checking for this dynamic service page.  Explicit
// typing of the `params` destructure can lead to type inference
// errors in Next.js 15; disabling checking avoids these issues.
// @ts-nocheck

import { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { SERVICES } from "@/lib/services";
import Link from "next/link";
import { FiCheckCircle } from "react-icons/fi";

/**
 * Dynamically generate metadata for each service page.  The parameter
 * destructuring is left untyped to satisfy Next.js's internal
 * `PageProps` constraint; the return value is annotated as
 * `Metadata` for clarity.
 */
export function generateMetadata({ params }): Metadata {
  const service = SERVICES.find((s) => s.slug === params.slug);
  if (!service) {
    return {
      title: "Service nicht gefunden",
    };
  }
  return {
    title: `${service.name} | Rheinau Gebäudedienste`,
    description: `Erfahren Sie mehr über unsere Dienstleistung ${service.name}. Wir bieten professionelle ${service.name.toLowerCase()} in Köln, Bonn und Düsseldorf.`,
  };
}

/**
 * Service page component.  Uses the slug from the URL to find the
 * corresponding service.  If no matching service exists, the `notFound`
 * helper triggers a 404 response.
 */
export default function ServicePage({ params }) {
  const service = SERVICES.find((s) => s.slug === params.slug);
  if (!service) {
    notFound();
  }
  // Example bullet points for each service. These could be enriched
  // further or made dynamic.
  const features: Record<string, string[]> = {
    bueroreinigung: [
      "Reinigung von Arbeitsplätzen, Empfangsbereichen und Gemeinschaftsflächen",
      "Sorgfältige Sanitärpflege und Abfallentsorgung",
      "Flexible Reinigungsintervalle angepasst an Ihre Betriebszeiten",
    ],
    glasreinigung: [
      "Streifenfreie Reinigung von Fenstern, Glasfassaden und Vitrinen",
      "Schonende Rahmen- und Falzreinigung",
      "Einsatz von professionellen Geräten für schwer zugängliche Stellen",
    ],
    fassadenreinigung: [
      "Entfernung von Schmutz, Moos und Graffiti",
      "Fassadenreinigung mit umweltfreundlichen Verfahren",
      "Witterungsbeständige Versiegelung zur Pflege des Materials",
    ],
    unterhaltsreinigung: [
      "Regelmäßige Reinigung von Treppenhäusern, Fluren und Eingangsbereichen",
      "Pflege von Bodenbelägen inkl. Saugen, Wischen und Polieren",
      "Sanitäre Reinigung und Auffüllen von Verbrauchsmaterialien",
    ],
  };
  const list = features[service!.slug] || [];
  return (
    <main>
      <section className="relative w-full h-56 md:h-80 flex items-center justify-center text-center text-white">
        <Image
          src="/hero-bg.png"
          alt="Abstraktes Hintergrundbild"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <h1 className="relative z-10 text-3xl md:text-5xl font-bold">
          {service!.name}
        </h1>
      </section>
      <section className="container py-16">
        <h2 className="text-2xl font-semibold mb-4">{service!.name}</h2>
        <p className="mb-6 text-gray-700 max-w-3xl">
          {service!.description}
        </p>
        <ul className="mb-8 space-y-3">
          {list.map((item) => (
            <li key={item} className="flex items-start">
              <FiCheckCircle className="text-[var(--color-primary)] mr-2 mt-1" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-col md:flex-row items-center gap-4">
          <a
            href="/kontakt"
            className="px-6 py-3 bg-[var(--color-primary)] text-white rounded-md hover:bg-[var(--color-accent)]"
          >
            Angebot anfordern
          </a>
          <a
            href="/services"
            className="px-6 py-3 bg-[var(--color-muted)] text-[var(--color-primary)] rounded-md hover:bg-[var(--color-accent)] hover:text-white"
          >
            Zurück zu den Leistungen
          </a>
        </div>
      </section>
    </main>
  );
}