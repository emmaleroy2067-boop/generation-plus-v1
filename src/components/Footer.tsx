import React from "react";
import Link from "next/link";
import { rubriquesListe } from "@/lib/design-system";
import { SITE_NAME, SITE_BASELINE, SITE_EMAIL } from "@/lib/constants";

const annee = new Date().getFullYear();

const liensLegaux = [
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/politique-confidentialite", label: "Confidentialité" },
  { href: "/cgu", label: "CGU" },
];

export function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-[#F8F5EF]" role="contentinfo">
      {/* Corps du footer */}
      <div
        style={{ maxWidth: "1280px" }}
        className="mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10"
      >
        {/* Colonne brand */}
        <div className="lg:col-span-1">
          <p
            className="mb-1"
            style={{ fontFamily: "var(--font-playfair)", fontSize: "1.75rem", fontStyle: "italic", fontWeight: 700, lineHeight: 1 }}
          >
            <span style={{ color: "#D42B2B" }}>{SITE_NAME.charAt(0)}</span>
            <span style={{ color: "#F8F5EF" }}>{SITE_NAME.slice(1)}</span>
          </p>
          <p
            className="mb-5"
            style={{ fontFamily: "var(--font-barlow)", fontSize: "0.8rem", fontWeight: 300, letterSpacing: "2px", color: "#6B6357" }}
          >
            {SITE_BASELINE}
          </p>
          <p
            className="text-[#9B968F] mb-6 leading-relaxed"
            style={{ fontFamily: "var(--font-barlow)", fontSize: "0.95rem" }}
          >
            Le magazine lifestyle de la nouvelle génération 55+ en Occitanie. Active, libre, épanouie.
          </p>
          {/* Réseaux sociaux */}
          <div className="flex gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${SITE_NAME} sur Facebook`}
              className="w-9 h-9 flex items-center justify-center border border-[#4A4540] text-[#9B968F] hover:border-[#D42B2B] hover:text-[#D42B2B] transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${SITE_NAME} sur Instagram`}
              className="w-9 h-9 flex items-center justify-center border border-[#4A4540] text-[#9B968F] hover:border-[#D42B2B] hover:text-[#D42B2B] transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${SITE_NAME} sur LinkedIn`}
              className="w-9 h-9 flex items-center justify-center border border-[#4A4540] text-[#9B968F] hover:border-[#D42B2B] hover:text-[#D42B2B] transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </div>

        {/* Colonne rubriques */}
        <div>
          <h3
            className="text-[#F8F5EF] font-semibold mb-5"
            style={{ fontFamily: "var(--font-barlow)", fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase" }}
          >
            Rubriques
          </h3>
          <ul className="space-y-2.5">
            {rubriquesListe.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/${r.slug}`}
                  className="text-[#9B968F] hover:text-[#F8F5EF] transition-colors"
                  style={{ fontFamily: "var(--font-barlow)", fontSize: "0.95rem" }}
                >
                  {r.nom}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Colonne magazine */}
        <div>
          <h3
            className="text-[#F8F5EF] font-semibold mb-5"
            style={{ fontFamily: "var(--font-barlow)", fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase" }}
          >
            Le Magazine
          </h3>
          <ul className="space-y-2.5">
            {[
              { href: "/blog", label: "Tous les articles" },
              { href: "/activites", label: "Activités" },
              { href: "/a-propos", label: "À propos" },
            ].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-[#9B968F] hover:text-[#F8F5EF] transition-colors"
                  style={{ fontFamily: "var(--font-barlow)", fontSize: "0.95rem" }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Colonne contact */}
        <div>
          <h3
            className="text-[#F8F5EF] font-semibold mb-5"
            style={{ fontFamily: "var(--font-barlow)", fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase" }}
          >
            Contact
          </h3>
          <address className="not-italic space-y-2">
            <a
              href={`mailto:${SITE_EMAIL}`}
              className="block text-[#9B968F] hover:text-[#D42B2B] transition-colors"
              style={{ fontFamily: "var(--font-barlow)", fontSize: "0.95rem" }}
            >
              {SITE_EMAIL}
            </a>
          </address>
          {/* Mini newsletter */}
          <div className="mt-8">
            <p
              className="text-[#F8F5EF] font-semibold mb-3"
              style={{ fontFamily: "var(--font-barlow)", fontSize: "0.85rem", letterSpacing: "0.04em", textTransform: "uppercase" }}
            >
              Newsletter gratuite
            </p>
            <Link
              href="#newsletter"
              className="inline-block px-5 py-2.5 border border-[#D42B2B] text-[#D42B2B] hover:bg-[#D42B2B] hover:text-white transition-colors font-semibold"
              style={{ fontFamily: "var(--font-barlow)", fontSize: "0.85rem", letterSpacing: "0.04em", textTransform: "uppercase" }}
            >
              Je m'abonne
            </Link>
          </div>
        </div>
      </div>

      {/* Bas du footer */}
      <div className="border-t border-[#1A1A1A]">
        <div
          style={{ maxWidth: "1280px" }}
          className="mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3"
        >
          <p
            className="text-[#4A4540]"
            style={{ fontFamily: "var(--font-barlow)", fontSize: "0.8rem" }}
          >
            &copy; {annee} {SITE_NAME}. Tous droits réservés.
          </p>
          <nav aria-label="Liens légaux">
            <ul className="flex gap-5">
              {liensLegaux.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[#4A4540] hover:text-[#9B968F] transition-colors"
                    style={{ fontFamily: "var(--font-barlow)", fontSize: "0.8rem" }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
