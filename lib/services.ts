export interface Service {
  slug: string;
  name: string;
  description: string;
}

/**
 * List of services offered by Rheinau Gebäudedienste.
 *
 * Each entry contains a slug (used in the URL path), a human readable
 * service name and a short description. When adding new services,
 * update this list and the corresponding page content will be generated
 * automatically.
 */
export const SERVICES: Service[] = [
  {
    slug: "bueroreinigung",
    name: "Büroreinigung",
    description:
      "Professionelle Reinigung und Pflege Ihrer Büroräume für ein hygienisches und motivierendes Arbeitsumfeld.",
  },
  {
    slug: "glasreinigung",
    name: "Fenster- & Glasreinigung",
    description:
      "Streifenfreie Reinigung von Fenstern, Glasfassaden und Rahmen – für klaren Durchblick und einen glänzenden Eindruck.",
  },
  {
    slug: "fassadenreinigung",
    name: "Fassadenreinigung",
    description:
      "Schonende und effiziente Reinigung von Fassaden, Klinker und Außenflächen, damit Ihr Gebäude wieder strahlt.",
  },
  {
    slug: "unterhaltsreinigung",
    name: "Unterhaltsreinigung",
    description:
      "Regelmäßige Reinigung von Gebäuden, Treppenhäusern und sanitären Anlagen – individuell an Ihren Bedarf angepasst.",
  },
];

export interface City {
  slug: string;
  name: string;
}

/**
 * Service areas. These are used to generate local landing pages and
 * highlight the regional Ausrichtung of the Unternehmen.
 */
export const CITIES: City[] = [
  { slug: "koeln", name: "Köln" },
  { slug: "bonn", name: "Bonn" },
  { slug: "duesseldorf", name: "Düsseldorf" },
];