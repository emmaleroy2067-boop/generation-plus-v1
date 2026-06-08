import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import type { ArticleMock } from "@/lib/mock-data";

type CardVariant = "main" | "standard" | "mini";

interface ArticleCardProps {
  article: ArticleMock;
  variant?: CardVariant;
  priority?: boolean;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function ArticleCard({ article, variant = "standard", priority = false }: ArticleCardProps) {
  const { titre, slug, rubrique, datePublication, dateModification, chapeau, tempsLecture, imagePrincipale, auteur } = article;

  const estMisAJour = !!dateModification && new Date(dateModification) > new Date(datePublication);
  const dateAffichee = estMisAJour ? dateModification! : datePublication;

  // Variante principale — grande carte hero
  if (variant === "main") {
    return (
      <article className="group relative overflow-hidden bg-[#0A0A0A] aspect-[16/9] lg:aspect-[21/9]">
        <Link href={`/blog/${slug.current}`} className="block w-full h-full" aria-label={titre}>
          <div className="absolute inset-0 img-hover-scale">
            <Image
              src={imagePrincipale.url}
              alt={imagePrincipale.alt}
              fill
              className="object-cover opacity-70 group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 100vw"
              priority={priority}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-10">
            <Badge rubrique={rubrique} className="mb-4" />
            <h2
              className="text-[#F8F5EF] mb-3"
              style={{
                fontFamily: "var(--font-playfair)",
                fontSize: "clamp(1.75rem, 3.5vw, 3rem)",
                lineHeight: "1.1",
                fontStyle: "italic",
              }}
            >
              {titre}
            </h2>
            <p
              className="text-[#F8F5EF]/80 mb-4 max-w-2xl hidden sm:block"
              style={{ fontFamily: "var(--font-barlow)", fontSize: "1.05rem" }}
            >
              {chapeau}
            </p>
            <div className="flex items-center gap-4 text-[#F8F5EF]/60" style={{ fontFamily: "var(--font-barlow)", fontSize: "0.85rem" }}>
              {auteur && <span>{auteur.nomComplet}</span>}
              {auteur && <span aria-hidden="true">·</span>}
              <time dateTime={dateAffichee}>{estMisAJour ? `Mis à jour le ${formatDate(dateAffichee)}` : formatDate(dateAffichee)}</time>
              <span aria-hidden="true">·</span>
              <span>{tempsLecture} min de lecture</span>
            </div>
          </div>
        </Link>
      </article>
    );
  }

  // Variante mini — liste compacte
  if (variant === "mini") {
    return (
      <article className="flex gap-4 group">
        <div className="flex-shrink-0 w-20 h-16 overflow-hidden">
          <Link href={`/blog/${slug.current}`} tabIndex={-1} aria-hidden="true">
            <Image
              src={imagePrincipale.url}
              alt=""
              width={80}
              height={64}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </Link>
        </div>
        <div className="flex-1 min-w-0">
          <Badge rubrique={rubrique} className="mb-1" />
          <h3 className="mt-1" style={{ fontFamily: "var(--font-playfair)", fontSize: "0.95rem", lineHeight: "1.3" }}>
            <Link
              href={`/blog/${slug.current}`}
              className="text-[#0A0A0A] hover:text-[#D42B2B] transition-colors line-clamp-2"
            >
              {titre}
            </Link>
          </h3>
          <p className="text-[#9B968F] mt-1" style={{ fontFamily: "var(--font-barlow)", fontSize: "0.8rem" }}>
            {tempsLecture} min
          </p>
        </div>
      </article>
    );
  }

  // Variante standard — carte classique
  return (
    <article className="group flex flex-col bg-[#F8F5EF] border border-[#E8E3DC] hover:border-transparent hover:shadow-card-hover transition-all duration-300">
      <div className="relative aspect-[3/2] overflow-hidden">
        <Link href={`/blog/${slug.current}`} tabIndex={-1} aria-hidden="true">
          <Image
            src={imagePrincipale.url}
            alt={imagePrincipale.alt}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          />
        </Link>
      </div>
      <div className="flex flex-col flex-1 p-5 lg:p-6">
        <Badge rubrique={rubrique} asLink className="mb-3 self-start" />
        <h3 className="flex-1" style={{ fontFamily: "var(--font-playfair)", fontSize: "1.2rem", lineHeight: "1.3", fontStyle: "italic" }}>
          <Link
            href={`/blog/${slug.current}`}
            className="text-[#0A0A0A] hover:text-[#D42B2B] transition-colors"
          >
            {titre}
          </Link>
        </h3>
        <p
          className="text-[#4A4540] mt-2 mb-4 line-clamp-2"
          style={{ fontFamily: "var(--font-barlow)", fontSize: "0.95rem", lineHeight: "1.6" }}
        >
          {chapeau}
        </p>
        <div
          className="flex items-center justify-between text-[#9B968F] pt-4 border-t border-[#E8E3DC]"
          style={{ fontFamily: "var(--font-barlow)", fontSize: "0.8rem" }}
        >
          <div className="flex items-center gap-2">
            {auteur && <span>{auteur.nomComplet}</span>}
          </div>
          <div className="flex items-center gap-2">
            <time dateTime={dateAffichee}>{estMisAJour ? `Mis à jour le ${formatDate(dateAffichee)}` : formatDate(dateAffichee)}</time>
            <span aria-hidden="true">·</span>
            <span>{tempsLecture} min</span>
          </div>
        </div>
      </div>
    </article>
  );
}
