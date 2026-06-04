import React from "react";
import Link from "next/link";
import { rubriquesListe } from "@/lib/design-system";

// Icônes SVG par rubrique
const icones: Record<string, React.ReactNode> = {
  "sante-vitalite": (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
    </svg>
  ),
  "argent-patrimoine": (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  ),
  "voyages-evasion": (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  "loisirs-culture": (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </svg>
  ),
  "famille-transmission": (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87" />
      <path d="M16 3.13a4 4 0 010 7.75" />
    </svg>
  ),
  "numerique-societe": (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
      <line x1="12" y1="18" x2="12.01" y2="18" />
    </svg>
  ),
  "bien-etre-psychologie": (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2a10 10 0 100 20 10 10 0 000-20z" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      <line x1="9" y1="9" x2="9.01" y2="9" />
      <line x1="15" y1="9" x2="15.01" y2="9" />
    </svg>
  ),
};

export function RubriqueGrid() {
  return (
    <section className="section-pad bg-[#F8F5EF]" aria-labelledby="rubriques-titre">
      <div style={{ maxWidth: "1280px" }} className="mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-12">
          <span
            className="text-[#D42B2B] block mb-2"
            style={{ fontFamily: "var(--font-bebas)", fontSize: "0.9rem", letterSpacing: "0.15em" }}
          >
            Le Magazine
          </span>
          <h2
            id="rubriques-titre"
            style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontStyle: "italic" }}
          >
            Toutes nos rubriques
          </h2>
          <p
            className="text-[#9B968F] mt-3 max-w-xl mx-auto"
            style={{ fontFamily: "var(--font-barlow)", fontSize: "1rem" }}
          >
            De la santé à l'art de vivre, explorez les sujets qui vous inspirent au quotidien.
          </p>
        </header>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {rubriquesListe.map((rubrique) => (
            <Link
              key={rubrique.slug}
              href={`/${rubrique.slug}`}
              className="group relative flex flex-col items-start p-5 lg:p-6 bg-white border border-[#E8E3DC] hover:border-transparent hover:shadow-card-hover transition-all duration-300 overflow-hidden"
              aria-label={`Rubrique ${rubrique.nom}`}
            >
              {/* Accent couleur en arrière-plan au hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300"
                style={{ backgroundColor: rubrique.couleur }}
                aria-hidden="true"
              />
              {/* Barre couleur en haut */}
              <div
                className="w-8 h-0.5 mb-5"
                style={{ backgroundColor: rubrique.couleur }}
                aria-hidden="true"
              />
              {/* Icône */}
              <div
                className="mb-4 transition-transform duration-300 group-hover:scale-110"
                style={{ color: rubrique.couleur }}
              >
                {icones[rubrique.slug]}
              </div>
              {/* Nom */}
              <h3
                className="text-[#0A0A0A] font-semibold leading-tight"
                style={{ fontFamily: "var(--font-barlow)", fontSize: "1rem", letterSpacing: "0.01em" }}
              >
                {rubrique.nom}
              </h3>
              {/* Flèche */}
              <span
                className="mt-3 text-[#9B968F] group-hover:translate-x-1 transition-transform duration-200 inline-block"
                style={{ fontSize: "1.1rem" }}
                aria-hidden="true"
              >
                &rarr;
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
