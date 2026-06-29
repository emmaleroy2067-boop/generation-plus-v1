import type { Metadata } from "next";
import { HeroEditorial } from "@/components/HeroEditorial";
import { ArticleCard } from "@/components/ArticleCard";
import { RubriqueGrid } from "@/components/RubriqueGrid";
import { ActiviteCard } from "@/components/ActiviteCard";
import { NewsletterBlock } from "@/components/NewsletterBlock";
import { Ticker } from "@/components/Ticker";
import { articlesMock, activitesMock } from "@/lib/mock-data";
import { SITE_NAME, SITE_BASELINE, SITE_URL } from "@/lib/constants";
import Link from "next/link";

export const metadata: Metadata = {
  title: `${SITE_NAME} — ${SITE_BASELINE}`,
  description: "Le magazine lifestyle 55+ en Occitanie. Activités, voyages, culture, patrimoine, bien-être : bien vivre après 55 ans, santé, vitalité & art de vivre.",
  openGraph: {
    title: `${SITE_NAME} — ${SITE_BASELINE}`,
    description: "Le magazine lifestyle 55+ en Occitanie.",
    type: "website",
  },
};

// JSON-LD Magazine
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Magazine",
  name: SITE_NAME,
  description: `${SITE_BASELINE} Le magazine lifestyle 55+ en Occitanie.`,
  url: process.env.NEXT_PUBLIC_SITE_URL || SITE_URL,
  inLanguage: "fr-FR",
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Occitanie, France",
  },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${process.env.NEXT_PUBLIC_SITE_URL || SITE_URL}/blog?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

export default function HomePage() {
  const articleUne = articlesMock.find((a) => a.enAvant) || articlesMock[0];
  const articlesRecents = articlesMock.filter((a) => !a.enAvant).slice(0, 6);
  const articlesMini = articlesMock.slice(0, 4);

  return (
    <>
      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero — article à la une */}
      <div className="pt-16 lg:pt-20">
        <HeroEditorial article={articleUne} />
      </div>

      {/* Ticker animé */}
      <Ticker />

      {/* Section articles récents */}
      <section className="section-pad bg-[#F8F5EF]" aria-labelledby="articles-recents-titre">
        <div style={{ maxWidth: "1280px" }} className="mx-auto px-4 sm:px-6 lg:px-8">
          <header className="flex items-end justify-between mb-10">
            <div>
              <span className="ligne-rouge mb-3 block" aria-hidden="true" />
              <h2
                id="articles-recents-titre"
                style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontStyle: "italic" }}
              >
                Derniers articles
              </h2>
            </div>
            <Link
              href="/blog"
              className="hidden sm:flex items-center gap-2 text-[#D42B2B] font-semibold hover:gap-3 transition-all"
              style={{ fontFamily: "var(--font-barlow)", fontSize: "0.875rem", letterSpacing: "0.04em", textTransform: "uppercase" }}
              aria-label="Voir tous les articles du blog"
            >
              Voir tout
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {articlesRecents.map((article) => (
              <ArticleCard key={article._id} article={article} variant="standard" />
            ))}
          </div>

          <div className="mt-10 text-center sm:hidden">
            <Link
              href="/blog"
              className="inline-block px-8 py-3.5 border-2 border-[#0A0A0A] text-[#0A0A0A] font-bold hover:bg-[#0A0A0A] hover:text-white transition-colors"
              style={{ fontFamily: "var(--font-barlow)", fontSize: "0.9rem", letterSpacing: "0.06em", textTransform: "uppercase" }}
            >
              Tous les articles
            </Link>
          </div>
        </div>
      </section>

      {/* Interlude éditorial */}
      <section
        className="py-20 lg:py-32 bg-[#0A0A0A] text-center"
        aria-label="Message éditorial"
      >
        <div style={{ maxWidth: "760px" }} className="mx-auto px-4">
          <span
            className="text-[#D42B2B] block mb-4"
            style={{ fontFamily: "var(--font-bebas)", fontSize: "0.85rem", letterSpacing: "0.15em" }}
          >
            Notre philosophie
          </span>
          <blockquote
            className="text-[#F8F5EF]"
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
              fontStyle: "italic",
              lineHeight: "1.3",
            }}
          >
            {`"${SITE_BASELINE} Sans filtre, sans limite."`}
          </blockquote>
          <p
            className="text-[#9B968F] mt-6"
            style={{ fontFamily: "var(--font-barlow)", fontSize: "1rem" }}
          >
            La rédaction de {SITE_NAME}
          </p>
        </div>
      </section>

      {/* Grille des rubriques */}
      <RubriqueGrid />

      {/* Section activités */}
      <section className="section-pad bg-[#F2EBE0]" aria-labelledby="activites-titre">
        <div style={{ maxWidth: "1280px" }} className="mx-auto px-4 sm:px-6 lg:px-8">
          <header className="flex items-end justify-between mb-10">
            <div>
              <span className="ligne-rouge mb-3 block" aria-hidden="true" />
              <h2
                id="activites-titre"
                style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontStyle: "italic" }}
              >
                Activités en Occitanie
              </h2>
              <p
                className="text-[#9B968F] mt-2"
                style={{ fontFamily: "var(--font-barlow)", fontSize: "1rem" }}
              >
                Randonnées, ateliers, rencontres... Vivez fort, près de chez vous.
              </p>
            </div>
            <Link
              href="/activites"
              className="hidden sm:flex items-center gap-2 text-[#D42B2B] font-semibold hover:gap-3 transition-all"
              style={{ fontFamily: "var(--font-barlow)", fontSize: "0.875rem", letterSpacing: "0.04em", textTransform: "uppercase" }}
              aria-label="Voir toutes les activités"
            >
              Voir tout
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </header>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {activitesMock.map((activite) => (
              <ActiviteCard key={activite._id} activite={activite} />
            ))}
          </div>
        </div>
      </section>

      {/* Section mini articles — articles par rubrique */}
      <section className="section-pad bg-[#F8F5EF]" aria-labelledby="selection-titre">
        <div style={{ maxWidth: "1280px" }} className="mx-auto px-4 sm:px-6 lg:px-8">
          <header className="mb-10">
            <span className="ligne-rouge mb-3 block" aria-hidden="true" />
            <h2
              id="selection-titre"
              style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontStyle: "italic" }}
            >
              Notre sélection
            </h2>
          </header>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
            {articlesMini.map((article) => (
              <ArticleCard key={article._id} article={article} variant="mini" />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <NewsletterBlock />
    </>
  );
}
