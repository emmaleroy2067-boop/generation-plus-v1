import React from "react";
import Image from "next/image";
import Link from "next/link";
import { difficulteLabels, difficulteColors } from "@/lib/design-system";
import type { ActiviteMock } from "@/lib/mock-data";

interface ActiviteCardProps {
  activite: ActiviteMock;
}

export function ActiviteCard({ activite }: ActiviteCardProps) {
  const { nom, slug, categorie, ville, departement, region, duree, difficulte, nombrePlaces, description, prix, image } = activite;

  const badgeDifficulte = difficulte ? difficulteLabels[difficulte] : null;
  const couleurDifficulte = difficulte ? difficulteColors[difficulte] : "#9B968F";

  return (
    <article className="group flex flex-col bg-white border border-[#E8E3DC] hover:shadow-card-hover transition-all duration-300">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={image.url}
          alt={image.alt}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
        />
        {/* Badges superposés */}
        <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
          {region === "Occitanie" && (
            <span
              className="px-3 py-1 bg-[#D42B2B] text-white text-xs font-bold uppercase tracking-wider"
              style={{ fontFamily: "var(--font-barlow)", letterSpacing: "0.08em" }}
            >
              Occitanie
            </span>
          )}
          {badgeDifficulte && (
            <span
              className="px-3 py-1 text-white text-xs font-bold uppercase tracking-wider"
              style={{
                fontFamily: "var(--font-barlow)",
                backgroundColor: couleurDifficulte,
                letterSpacing: "0.08em",
              }}
              aria-label={`Niveau : ${badgeDifficulte}`}
            >
              {badgeDifficulte}
            </span>
          )}
          {prix === 0 && (
            <span
              className="px-3 py-1 bg-[#6B8F71] text-white text-xs font-bold uppercase tracking-wider"
              style={{ fontFamily: "var(--font-barlow)", letterSpacing: "0.08em" }}
            >
              Gratuit
            </span>
          )}
        </div>
      </div>

      {/* Contenu */}
      <div className="flex flex-col flex-1 p-5 lg:p-6">
        {/* Catégorie */}
        <span
          className="text-[#9B968F] mb-2 block"
          style={{ fontFamily: "var(--font-barlow)", fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase" }}
        >
          {categorie.replace(/-/g, " & ")}
        </span>

        {/* Nom */}
        <h3 className="flex-1 mb-3" style={{ fontFamily: "var(--font-playfair)", fontSize: "1.15rem", lineHeight: "1.3", fontStyle: "italic" }}>
          <Link
            href={`/activites/${slug.current}`}
            className="text-[#0A0A0A] hover:text-[#D42B2B] transition-colors"
          >
            {nom}
          </Link>
        </h3>

        {/* Description */}
        <p
          className="text-[#4A4540] mb-4 line-clamp-2"
          style={{ fontFamily: "var(--font-barlow)", fontSize: "0.95rem", lineHeight: "1.6" }}
        >
          {description}
        </p>

        {/* Infos pratiques */}
        <div className="flex flex-wrap gap-3 mb-4 pt-4 border-t border-[#E8E3DC]">
          {/* Lieu */}
          <span
            className="flex items-center gap-1.5 text-[#4A4540]"
            style={{ fontFamily: "var(--font-barlow)", fontSize: "0.85rem" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {ville}{departement ? ` — ${departement}` : ""}
          </span>

          {/* Durée */}
          {duree && (
            <span
              className="flex items-center gap-1.5 text-[#4A4540]"
              style={{ fontFamily: "var(--font-barlow)", fontSize: "0.85rem" }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              {duree}
            </span>
          )}

          {/* Places */}
          {nombrePlaces && (
            <span
              className="flex items-center gap-1.5 text-[#4A4540]"
              style={{ fontFamily: "var(--font-barlow)", fontSize: "0.85rem" }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
              </svg>
              {nombrePlaces} places
            </span>
          )}
        </div>

        {/* Prix + CTA */}
        <div className="flex items-center justify-between">
          <span
            className="font-bold text-[#0A0A0A]"
            style={{ fontFamily: "var(--font-barlow)", fontSize: "1.1rem" }}
          >
            {prix === 0 ? "Gratuit" : prix ? `${prix} €` : "Prix non communiqué"}
          </span>
          <Link
            href={`/activites/${slug.current}`}
            className="px-5 py-2.5 border border-[#D42B2B] text-[#D42B2B] font-bold hover:bg-[#D42B2B] hover:text-white transition-colors"
            style={{ fontFamily: "var(--font-barlow)", fontSize: "0.8rem", letterSpacing: "0.06em", textTransform: "uppercase" }}
          >
            En savoir plus
          </Link>
        </div>
      </div>
    </article>
  );
}
