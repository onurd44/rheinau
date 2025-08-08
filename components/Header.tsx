"use client";

import Link from "next/link";
import { useState } from "react";
import { FiMenu, FiX, FiPhone, FiMessageCircle, FiCalendar } from "react-icons/fi";

/**
 * Site header component.
 *
 * Provides a responsive navigation bar with links to the main sections of
 * the website and prominent call‑to‑action buttons. On smaller screens a
 * hamburger menu is used to toggle the navigation. Icons from
 * react‑icons convey the purpose of each CTA without overwhelming the
 * design.
 */
export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="container flex items-center justify-between py-4">
        <Link href="/" className="text-2xl font-bold text-[var(--color-primary)]">
          Rheinau&nbsp;Gebäudedienste
        </Link>
        {/* Desktop navigation */}
        <ul className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <li>
            <Link href="/" className="hover:text-[var(--color-accent)]">
              Start
            </Link>
          </li>
          <li>
            <Link href="/services" className="hover:text-[var(--color-accent)]">
              Leistungen
            </Link>
          </li>
          <li>
            <Link href="/kontakt" className="hover:text-[var(--color-accent)]">
              Kontakt
            </Link>
          </li>
          <li>
            <Link href="/impressum" className="hover:text-[var(--color-accent)]">
              Impressum
            </Link>
          </li>
          <li>
            <Link href="/datenschutz" className="hover:text-[var(--color-accent)]">
              Datenschutz
            </Link>
          </li>
        </ul>
        {/* CTA buttons visible on desktop */}
        <div className="hidden md:flex items-center space-x-3">
          <a
            href="tel:+4922198657472"
            className="flex items-center px-4 py-2 text-white bg-[var(--color-primary)] rounded-md hover:bg-[var(--color-accent)]"
          >
            <FiPhone className="mr-2" /> Anrufen
          </a>
          <a
            href="https://wa.me/4922198657472"
            className="flex items-center px-4 py-2 text-[var(--color-primary)] border border-[var(--color-primary)] rounded-md hover:bg-[var(--color-muted)]"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiMessageCircle className="mr-2" /> WhatsApp
          </a>
        </div>
        {/* Mobile menu button */}
        <button
          type="button"
          className="md:hidden text-[var(--color-primary)] focus:outline-none"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Menü schließen" : "Menü öffnen"}
        >
          {open ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </nav>
      {/* Mobile navigation */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <ul className="flex flex-col space-y-4 px-4 py-6 text-base">
            <li>
              <Link
                href="/"
                className="block" 
                onClick={() => setOpen(false)}
              >
                Start
              </Link>
            </li>
            <li>
              <Link
                href="/services"
                className="block"
                onClick={() => setOpen(false)}
              >
                Leistungen
              </Link>
            </li>
            <li>
              <Link
                href="/kontakt"
                className="block"
                onClick={() => setOpen(false)}
              >
                Kontakt
              </Link>
            </li>
            <li>
              <Link
                href="/impressum"
                className="block"
                onClick={() => setOpen(false)}
              >
                Impressum
              </Link>
            </li>
            <li>
              <Link
                href="/datenschutz"
                className="block"
                onClick={() => setOpen(false)}
              >
                Datenschutz
              </Link>
            </li>
            <li className="flex space-x-3 pt-4">
              <a
                href="tel:+4922198657472"
                className="flex-1 flex items-center justify-center px-4 py-2 text-white bg-[var(--color-primary)] rounded-md"
                onClick={() => setOpen(false)}
              >
                <FiPhone className="mr-2" /> Anrufen
              </a>
              <a
                href="https://wa.me/4922198657472"
                className="flex-1 flex items-center justify-center px-4 py-2 text-[var(--color-primary)] border border-[var(--color-primary)] rounded-md"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
              >
                <FiMessageCircle className="mr-2" /> WhatsApp
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}