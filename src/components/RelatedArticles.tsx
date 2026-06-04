import React from "react";
import { ArticleCard } from "@/components/ArticleCard";
import type { ArticleMock } from "@/lib/mock-data";

interface RelatedArticlesProps {
  articles: ArticleMock[];
  titre?: string;
}

export function RelatedArticles({ articles, titre = "Sur le même sujet" }: RelatedArticlesProps) {
  if (!articles.length) return null;

  return (
    <section className="section-pad border-t border-[#E8E3DC]" aria-labelledby="articles-lies-titre">
      <div style={{ maxWidth: "1280px" }} className="mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-10">
          <span className="ligne-rouge mb-3" aria-hidden="true" />
          <h2
            id="articles-lies-titre"
            style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(1.5rem, 2.5vw, 2rem)", fontStyle: "italic" }}
          >
            {titre}
          </h2>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {articles.slice(0, 3).map((article) => (
            <ArticleCard key={article._id} article={article} variant="standard" />
          ))}
        </div>
      </div>
    </section>
  );
}
