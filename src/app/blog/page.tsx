import type { Metadata } from "next";
import { Suspense } from "react";
import { ArticleCard } from "@/components/ArticleCard";
import { BlogFilters } from "@/components/BlogFilters";
import { articlesMock } from "@/lib/mock-data";
import { nomRubriques } from "@/lib/design-system";

export const metadata: Metadata = {
  title: "Blog — Tous les articles",
  description: "Santé, voyages, patrimoine, bien-être... Tous nos articles pour la nouvelle génération 55+ en Occitanie. Bien vivre après 55 ans.",
};

const ARTICLES_PAR_PAGE = 9;

interface BlogPageProps {
  searchParams: { rubrique?: string; q?: string; page?: string };
}

export default function BlogPage({ searchParams }: BlogPageProps) {
  const { rubrique, q, page } = searchParams;
  const pageNum = Math.max(1, parseInt(page || "1"));

  // Filtrage
  let articles = [...articlesMock];
  if (rubrique) articles = articles.filter((a) => a.rubrique === rubrique);
  if (q) {
    const terme = q.toLowerCase();
    articles = articles.filter(
      (a) =>
        a.titre.toLowerCase().includes(terme) ||
        a.chapeau.toLowerCase().includes(terme)
    );
  }

  const total = articles.length;
  const totalPages = Math.ceil(total / ARTICLES_PAR_PAGE);
  const debut = (pageNum - 1) * ARTICLES_PAR_PAGE;
  const articlesPagines = articles.slice(debut, debut + ARTICLES_PAR_PAGE);

  const titrePage = rubrique
    ? `${nomRubriques[rubrique as keyof typeof nomRubriques] || rubrique} — Blog`
    : q
    ? `Résultats pour "${q}"`
    : "Tous les articles";

  return (
    <>
      {/* Header */}
      <div className="pt-16 lg:pt-20 bg-[#F8F5EF]">
        <div className="section-pad pb-10">
          <div style={{ maxWidth: "1280px" }} className="mx-auto px-4 sm:px-6 lg:px-8">
            <span className="ligne-rouge mb-4 block" aria-hidden="true" />
            <h1
              style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(2rem, 4vw, 3.5rem)", fontStyle: "italic" }}
            >
              {titrePage}
            </h1>
            <p
              className="text-[#9B968F] mt-2"
              style={{ fontFamily: "var(--font-barlow)", fontSize: "1rem" }}
            >
              {total} article{total > 1 ? "s" : ""}
            </p>
          </div>
        </div>
      </div>

      {/* Filtres + articles */}
      <div className="section-pad bg-[#F8F5EF]">
        <div style={{ maxWidth: "1280px" }} className="mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <Suspense fallback={<div className="h-24 bg-[#E8E3DC] animate-pulse" />}>
              <BlogFilters />
            </Suspense>
          </div>

          {articlesPagines.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {articlesPagines.map((article) => (
                <ArticleCard key={article._id} article={article} variant="standard" />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p
                className="text-[#9B968F]"
                style={{ fontFamily: "var(--font-barlow)", fontSize: "1.1rem" }}
              >
                Aucun article trouvé.{" "}
                <a href="/blog" className="text-[#D42B2B] underline">
                  Voir tous les articles
                </a>
              </p>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <nav className="mt-12 flex justify-center gap-2" aria-label="Pagination">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => {
                const params = new URLSearchParams();
                if (rubrique) params.set("rubrique", rubrique);
                if (q) params.set("q", q);
                if (num > 1) params.set("page", String(num));
                const href = `/blog${params.toString() ? `?${params.toString()}` : ""}`;
                const isCurrent = num === pageNum;
                return (
                  <a
                    key={num}
                    href={href}
                    aria-label={`Page ${num}`}
                    aria-current={isCurrent ? "page" : undefined}
                    className="w-10 h-10 flex items-center justify-center border transition-colors font-semibold"
                    style={{
                      fontFamily: "var(--font-barlow)",
                      fontSize: "0.9rem",
                      backgroundColor: isCurrent ? "#D42B2B" : "white",
                      color: isCurrent ? "white" : "#4A4540",
                      borderColor: isCurrent ? "#D42B2B" : "#E8E3DC",
                    }}
                  >
                    {num}
                  </a>
                );
              })}
            </nav>
          )}
        </div>
      </div>
    </>
  );
}
