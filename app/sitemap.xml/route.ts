import { NextResponse } from "next/server";
import { SERVICES, CITIES } from "@/lib/services";

/**
 * Generates a simple XML sitemap listing the main pages, service
 * pages and local landing pages. To inform search engines about the
 * available URLs, the sitemap dynamically iterates over the services and
 * cities defined in `lib/services.ts`. The base URL can be overridden
 * through the NEXT_PUBLIC_SITE_URL environment variable.
 */
export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";
  const staticPages = ["", "/services", "/kontakt", "/impressum", "/datenschutz"];
  const servicePages = SERVICES.map((s) => `/services/${s.slug}`);
  const cityPages = CITIES.map((c) => `/gebaeudereinigung-${c.slug}`);
  const allPages = [...staticPages, ...servicePages, ...cityPages];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${allPages
    .map((path) => {
      return `  <url>\n    <loc>${baseUrl}${path}</loc>\n  </url>`;
    })
    .join("\n")}\n</urlset>`;
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}