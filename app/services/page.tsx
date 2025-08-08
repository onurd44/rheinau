import { Metadata } from "next";
import ServiceCard from "@/components/ServiceCard";
import { SERVICES } from "@/lib/services";
import { FiBriefcase, FiEye, FiHome, FiLayers } from "react-icons/fi";

export const metadata: Metadata = {
  title: "Unsere Leistungen | Rheinau Gebäudedienste",
  description:
    "Übersicht unserer Dienstleistungen: Büroreinigung, Fensterreinigung, Fassadenreinigung und Unterhaltsreinigung für Köln, Bonn und Düsseldorf.",
};

/**
 * Services overview page.
 *
 * Lists all defined services with icons and short descriptions. The icons
 * correspond to the order of services in the SERVICES array. When adding
 * services, extend the icons array accordingly.
 */
export default function ServicesPage() {
  // Define icons for each service in order
  const icons = [
    <FiBriefcase key="bueroreinigung" />,
    <FiEye key="glasreinigung" />,
    <FiLayers key="fassadenreinigung" />,
    <FiHome key="unterhaltsreinigung" />,
  ];
  return (
    <main className="container py-16">
      <h1 className="text-3xl font-bold mb-6">Unsere Leistungen</h1>
      <p className="mb-8 text-gray-700 max-w-2xl">
        Wir bieten ein umfassendes Spektrum an Reinigungsdiensten für
        Unternehmen und Privathaushalte in Köln, Bonn und Düsseldorf. Wählen Sie
        aus unseren Kernleistungen und lassen Sie sich individuell beraten.
      </p>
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
    </main>
  );
}