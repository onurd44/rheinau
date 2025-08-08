import type { Metadata } from "next";
import Script from "next/script";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Rheinau Gebäudedienste – Gebäudereinigung in Köln, Bonn & Düsseldorf",
    template: "%s | Rheinau Gebäudedienste",
  },
  description:
    "Professionelle Gebäudereinigung und Gebäudeservice für Köln, Bonn und Düsseldorf. Büroreinigung, Glas- und Fassadenreinigung sowie Unterhaltsreinigung – maßgeschneidert auf Ihre Bedürfnisse.",
};

/**
 * Root layout for the entire application.
 *
 * Provides the shared header and footer, loads the global styles and
 * integrates Google Analytics and structured data. The language
 * attribute is set to German as the target audience is located in
 * Germany.
 */
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID || "G-XXXXXXXX";
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";
  // Structured data for the LocalBusiness schema
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Rheinau Gebäudedienste",
    image: `${siteUrl}/hero-bg.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Im Zollhafen 18",
      addressLocality: "Köln",
      postalCode: "50678",
      addressCountry: "DE",
    },
    telephone: "+49 221 98657472",
    email: "info@rheinau-fs.de",
    url: siteUrl,
    openingHours: [
      "Mo-Fr 09:30-19:00",
      "Sa 10:00-16:00",
    ],
  };
  return (
    <html lang="de">
      <head>
        {/* Google Analytics 4 */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
          strategy="afterInteractive"
        />
        <Script id="ga-setup" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${gaId}', {
              page_path: window.location.pathname,
            });
          `}
        </Script>
        {/* Structured data for SEO */}
        <Script id="structured-data" type="application/ld+json">
          {JSON.stringify(structuredData)}
        </Script>
      </head>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
