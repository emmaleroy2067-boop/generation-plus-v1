import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import type { ArticleMock } from "@/lib/mock-data";

interface HeroEditorialProps {
  article: ArticleMock;
}

export function HeroEditorial({ article }: HeroEditorialProps) {
  const { titre, slug, rubrique, datePublication, chapeau, tempsLecture, auteur } = article;

  const dateFormatee = new Date(datePublication).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <section
      className="relative w-full overflow-hidden bg-[#0A0A0A]"
      style={{ minHeight: "85vh" }}
      aria-label="Article à la une"
    >
      {/* Image de fond */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero/hero-banner.png"
          alt="Bannière éditoriale Génération+ — l'art de vivre après 55 ans, santé, vitalité et passions"
          fill
          className="object-cover opacity-60"
          sizes="100vw"
          priority={true}
        />
      </div>

      {/* Dégradé */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to top, rgba(10,10,10,0.96) 0%, rgba(10,10,10,0.5) 50%, rgba(10,10,10,0.1) 100%)" }}
        aria-hidden="true"
      />

      {/* Contenu */}
      <div
        className="relative h-full flex flex-col justify-end"
        style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 1.5rem" }}
      >
        <div className="pb-16 lg:pb-24 pt-32 max-w-3xl">
          {/* Surtitre */}
          <div
            className="flex items-center gap-3 mb-4"
            style={{ fontFamily: "var(--font-barlow)", fontSize: "0.8rem", letterSpacing: "0.12em" }}
          >
            <span
              className="text-[#D42B2B] font-bold uppercase"
              style={{ fontFamily: "var(--font-bebas)", fontSize: "0.85rem", letterSpacing: "0.15em" }}
            >
              A la une
            </span>
            <span className="text-[#9B968F]" aria-hidden="true">/</span>
            <Badge rubrique={rubrique} />
          </div>

          {/* Titre */}
          <h1
            className="text-[#F8F5EF] mb-5"
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "clamp(2rem, 4.5vw, 4rem)",
              lineHeight: "1.08",
              fontStyle: "italic",
              fontWeight: 700,
            }}
          >
            {titre}
          </h1>

          {/* Chapeau */}
          <p
            className="text-[#F8F5EF]/80 mb-8 max-w-2xl"
            style={{ fontFamily: "var(--font-barlow)", fontSize: "1.1rem", lineHeight: "1.65" }}
          >
            {chapeau}
          </p>

          {/* Meta + CTA */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div
              className="flex items-center gap-3 text-[#F8F5EF]/60"
              style={{ fontFamily: "var(--font-barlow)", fontSize: "0.875rem" }}
            >
              {auteur && <span className="text-[#F8F5EF]/80 font-semibold">{auteur.nomComplet}</span>}
              {auteur && <span aria-hidden="true">&middot;</span>}
              <time dateTime={datePublication}>{dateFormatee}</time>
              <span aria-hidden="true">&middot;</span>
              <span>{tempsLecture} min de lecture</span>
            </div>
            <Link
              href={`/blog/${slug.current}`}
              className="px-7 py-3.5 bg-[#D42B2B] text-white font-bold hover:bg-[#B82424] transition-colors flex-shrink-0"
              style={{ fontFamily: "var(--font-barlow)", fontSize: "0.9rem", letterSpacing: "0.06em", textTransform: "uppercase" }}
            >
              Lire l'article
            </Link>
          </div>
        </div>
      </div>

      {/* Indicateur de scroll */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce"
        aria-hidden="true"
      >
        <span
          className="text-[#F8F5EF]/40"
          style={{ fontFamily: "var(--font-barlow)", fontSize: "0.7rem", letterSpacing: "0.12em", textTransform: "uppercase" }}
        >
          Défiler
        </span>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#F8F5EF]/40">
          <path d="M3 6L8 11L13 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
    </section>
  );
}
