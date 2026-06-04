"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { rubriquesListe, couleursRubriques } from "@/lib/design-system";

export function BlogFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rubriqueActive = searchParams.get("rubrique") || "";
  const [recherche, setRecherche] = useState(searchParams.get("q") || "");

  function changerRubrique(slug: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (slug) {
      params.set("rubrique", slug);
    } else {
      params.delete("rubrique");
    }
    params.delete("page");
    router.push(`/blog?${params.toString()}`);
  }

  function lancerRecherche(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    if (recherche.trim()) {
      params.set("q", recherche.trim());
    } else {
      params.delete("q");
    }
    params.delete("page");
    router.push(`/blog?${params.toString()}`);
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Recherche */}
      <form onSubmit={lancerRecherche} role="search">
        <label htmlFor="blog-search" className="sr-only">
          Rechercher un article
        </label>
        <div className="relative">
          <input
            id="blog-search"
            type="search"
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            placeholder="Rechercher un article..."
            className="w-full px-5 py-3.5 pr-14 bg-white border border-[#E8E3DC] text-[#0A0A0A] placeholder-[#9B968F] focus:outline-none focus:border-[#D42B2B] transition-colors"
            style={{ fontFamily: "var(--font-barlow)", fontSize: "1rem" }}
            autoComplete="off"
          />
          <button
            type="submit"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9B968F] hover:text-[#D42B2B] transition-colors"
            aria-label="Lancer la recherche"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
          </button>
        </div>
      </form>

      {/* Filtres par rubrique */}
      <div>
        <p
          className="text-[#9B968F] mb-3"
          style={{ fontFamily: "var(--font-barlow)", fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase" }}
          id="filtres-label"
        >
          Filtrer par rubrique
        </p>
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-labelledby="filtres-label"
        >
          {/* Bouton "Tous" */}
          <button
            onClick={() => changerRubrique("")}
            className={`px-4 py-2 border font-semibold transition-all duration-200 ${
              !rubriqueActive
                ? "bg-[#0A0A0A] text-white border-[#0A0A0A]"
                : "bg-white text-[#4A4540] border-[#E8E3DC] hover:border-[#0A0A0A]"
            }`}
            style={{ fontFamily: "var(--font-barlow)", fontSize: "0.8rem", letterSpacing: "0.06em", textTransform: "uppercase" }}
            aria-pressed={!rubriqueActive}
          >
            Tous
          </button>

          {rubriquesListe.map((r) => {
            const isActive = rubriqueActive === r.slug;
            return (
              <button
                key={r.slug}
                onClick={() => changerRubrique(r.slug)}
                className="px-4 py-2 border font-semibold transition-all duration-200"
                style={{
                  fontFamily: "var(--font-barlow)",
                  fontSize: "0.8rem",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  backgroundColor: isActive ? couleursRubriques[r.slug] : "white",
                  color: isActive ? "white" : "#4A4540",
                  borderColor: isActive ? couleursRubriques[r.slug] : "#E8E3DC",
                }}
                aria-pressed={isActive}
              >
                {r.nom}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
