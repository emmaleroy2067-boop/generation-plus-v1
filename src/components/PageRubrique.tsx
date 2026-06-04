import React from "react";
import { ArticleCard } from "@/components/ArticleCard";
import { NewsletterBlock } from "@/components/NewsletterBlock";
import { couleursRubriques } from "@/lib/design-system";
import { articlesMock } from "@/lib/mock-data";

interface PageRubriqueProps {
  slug: string;
  nom: string;
  description: string;
}

export function PageRubrique({ slug, nom, description }: PageRubriqueProps) {
  const couleur = couleursRubriques[slug] || "#D42B2B";
  const articles = articlesMock.filter((a) => a.rubrique === slug);
  const articlesAutres = articlesMock.filter((a) => a.rubrique !== slug).slice(0, 3);

  return (
    <>
      {/* Header rubrique */}
      <div className="pt-16 lg:pt-20">
        <header
          className="py-16 lg:py-24 border-b-4"
          style={{ borderColor: couleur, backgroundColor: "#F8F5EF" }}
        >
          <div style={{ maxWidth: "1280px" }} className="mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className="w-12 h-1 mb-5"
              style={{ backgroundColor: couleur }}
              aria-hidden="true"
            />
            <span
              className="block mb-2 font-semibold"
              style={{
                fontFamily: "var(--font-barlow)",
                fontSize: "0.75rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: couleur,
              }}
            >
              Rubrique
            </span>
            <h1
              style={{
                fontFamily: "var(--font-playfair)",
                fontSize: "clamp(2.5rem, 5vw, 4rem)",
                fontStyle: "italic",
                lineHeight: "1.08",
              }}
            >
              {nom}
            </h1>
            <p
              className="text-[#4A4540] mt-4 max-w-2xl"
              style={{ fontFamily: "var(--font-barlow)", fontSize: "1.1rem", lineHeight: "1.65" }}
            >
              {description}
            </p>
          </div>
        </header>
      </div>

      {/* Articles de la rubrique */}
      <section className="section-pad bg-[#F8F5EF]" aria-labelledby="articles-rubrique-titre">
        <div style={{ maxWidth: "1280px" }} className="mx-auto px-4 sm:px-6 lg:px-8">
          {articles.length > 0 ? (
            <>
              {/* Premier article en grand */}
              {articles[0] && (
                <div className="mb-10">
                  <ArticleCard article={articles[0]} variant="main" priority />
                </div>
              )}
              {/* Reste en grille */}
              {articles.length > 1 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                  {articles.slice(1).map((article) => (
                    <ArticleCard key={article._id} article={article} variant="standard" />
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-20">
              <p
                className="text-[#9B968F]"
                style={{ fontFamily: "var(--font-barlow)", fontSize: "1.1rem" }}
              >
                Les premiers articles de cette rubrique arrivent très bientôt.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Autres articles pour découvrir */}
      {articlesAutres.length > 0 && (
        <section className="section-pad bg-[#F2EBE0]" aria-labelledby="autres-articles-titre">
          <div style={{ maxWidth: "1280px" }} className="mx-auto px-4 sm:px-6 lg:px-8">
            <header className="mb-10">
              <span className="ligne-rouge mb-3 block" aria-hidden="true" />
              <h2
                id="autres-articles-titre"
                style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(1.5rem, 2.5vw, 2rem)", fontStyle: "italic" }}
              >
                À découvrir aussi
              </h2>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {articlesAutres.map((article) => (
                <ArticleCard key={article._id} article={article} variant="standard" />
              ))}
            </div>
          </div>
        </section>
      )}

      <NewsletterBlock />
    </>
  );
}
