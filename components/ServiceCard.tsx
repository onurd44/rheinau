import Link from "next/link";
import { ReactNode } from "react";

interface Props {
  slug: string;
  name: string;
  description: string;
  icon: ReactNode;
}

/**
 * Card component used to present a service on the services overview page.
 *
 * Includes an icon, service title, short description and link to
 * the detailed service page. The card has a subtle hover effect and
 * responds gracefully on smaller screens.
 */
export default function ServiceCard({ slug, name, description, icon }: Props) {
  return (
    <div className="border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="text-[var(--color-primary)] text-3xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{name}</h3>
      <p className="text-sm text-gray-700 mb-4">{description}</p>
      <Link
        href={`/services/${slug}`}
        className="text-[var(--color-primary)] font-medium hover:text-[var(--color-accent)]"
      >
        Mehr erfahren →
      </Link>
    </div>
  );
}