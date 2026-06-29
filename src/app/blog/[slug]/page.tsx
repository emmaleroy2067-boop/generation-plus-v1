import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ReadingProgress } from "@/components/ReadingProgress";
import { SocialShare } from "@/components/SocialShare";
import { RelatedArticles } from "@/components/RelatedArticles";
import { NewsletterBlock } from "@/components/NewsletterBlock";
import { articlesMock } from "@/lib/mock-data";
import { nomRubriques } from "@/lib/design-system";
import { SITE_NAME, SITE_URL } from "@/lib/constants";

interface ArticlePageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const article = articlesMock.find((a) => a.slug.current === params.slug);
  if (!article) return { title: "Article introuvable" };

  return {
    title: article.titre,
    description: article.chapeau,
    openGraph: {
      title: article.titre,
      description: article.chapeau,
      type: "article",
      publishedTime: article.datePublication,
      images: [{ url: article.imagePrincipale.url, alt: article.imagePrincipale.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.titre,
      description: article.chapeau,
      images: [article.imagePrincipale.url],
    },
  };
}

export async function generateStaticParams() {
  return articlesMock.map((a) => ({ slug: a.slug.current }));
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const article = articlesMock.find((a) => a.slug.current === params.slug);
  if (!article) notFound();

  const articlesLies = articlesMock
    .filter((a) => a.rubrique === article.rubrique && a._id !== article._id)
    .slice(0, 3);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || SITE_URL;
  const articleUrl = `${siteUrl}/blog/${article.slug.current}`;
  const nomRubrique = nomRubriques[article.rubrique as keyof typeof nomRubriques] || article.rubrique;

  const estMisAJour = !!article.dateModification && new Date(article.dateModification) > new Date(article.datePublication);
  const dateAffichee = estMisAJour ? article.dateModification! : article.datePublication;
  const dateFormatee = new Date(dateAffichee).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  // Schema.org Article
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.titre,
    description: article.chapeau,
    image: article.imagePrincipale.url,
    datePublished: article.datePublication,
    ...(article.dateModification ? { dateModified: article.dateModification } : {}),
    author: article.auteur
      ? { "@type": "Person", name: article.auteur.nomComplet }
      : { "@type": "Organization", name: SITE_NAME },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: siteUrl,
    },
    url: articleUrl,
    timeRequired: `PT${article.tempsLecture}M`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <ReadingProgress />

      <article className="pt-16 lg:pt-20">
        {/* Image principale */}
        <div className="relative w-full bg-[#0A0A0A]" style={{ height: "60vh", minHeight: "400px" }}>
          <Image
            src={article.imagePrincipale.url}
            alt={article.imagePrincipale.alt}
            fill
            className="object-cover opacity-80"
            priority
            sizes="100vw"
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to bottom, rgba(10,10,10,0) 40%, rgba(10,10,10,0.7) 100%)" }}
            aria-hidden="true"
          />
        </div>

        {/* Contenu principal */}
        <div className="bg-[#F8F5EF]">
          <div style={{ maxWidth: "760px" }} className="mx-auto px-4 sm:px-6 py-10 lg:py-14">
            {/* Breadcrumb */}
            <Breadcrumb
              items={[
                { label: "Accueil", href: "/" },
                { label: nomRubrique, href: `/${article.rubrique}` },
                { label: article.titre },
              ]}
            />

            {/* Badge rubrique */}
            <Badge rubrique={article.rubrique} asLink className="mt-4 mb-5" />

            {/* Titre */}
            <h1
              className="text-[#0A0A0A] mb-5"
              style={{
                fontFamily: "var(--font-playfair)",
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                fontStyle: "italic",
                lineHeight: "1.08",
              }}
            >
              {article.titre}
            </h1>

            {/* Chapeau */}
            <p
              className="text-[#4A4540] mb-8 pb-8 border-b border-[#E8E3DC]"
              style={{
                fontFamily: "var(--font-barlow)",
                fontSize: "1.2rem",
                lineHeight: "1.65",
                fontWeight: 500,
              }}
            >
              {article.chapeau}
            </p>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              {article.auteur && (
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full bg-[#E8E3DC] flex items-center justify-center text-[#9B968F] font-bold"
                    style={{ fontFamily: "var(--font-barlow)", fontSize: "0.95rem" }}
                    aria-hidden="true"
                  >
                    {article.auteur.nomComplet.charAt(0)}
                  </div>
                  <div>
                    <p
                      className="font-semibold text-[#0A0A0A]"
                      style={{ fontFamily: "var(--font-barlow)", fontSize: "0.9rem" }}
                    >
                      {article.auteur.nomComplet}
                    </p>
                    {article.auteur.bioCourte && (
                      <p className="text-[#9B968F]" style={{ fontFamily: "var(--font-barlow)", fontSize: "0.8rem" }}>
                        {article.auteur.bioCourte}
                      </p>
                    )}
                  </div>
                </div>
              )}
              <div
                className="flex items-center gap-3 text-[#9B968F] ml-auto"
                style={{ fontFamily: "var(--font-barlow)", fontSize: "0.85rem" }}
              >
                <time dateTime={dateAffichee}>{estMisAJour ? `Mis à jour le ${dateFormatee}` : dateFormatee}</time>
                <span aria-hidden="true">&middot;</span>
                <span>{article.tempsLecture} min de lecture</span>
              </div>
            </div>

            {/* Corps article — mock texte */}
            <div className="article-body">
              <p>
                Cet article sera bientôt disponible avec le contenu complet rédigé par notre équipe éditoriale.
                En attendant, voici le chapeau : <strong>{article.chapeau}</strong>
              </p>
              <h2>Les points clés à retenir</h2>
              <p>
                Nos experts ont analysé ce sujet en profondeur pour vous apporter des conseils pratiques,
                des données scientifiques récentes et des témoignages concrets. L'objectif est de vous aider
                à prendre les meilleures décisions pour votre qualité de vie.
              </p>
              <blockquote>
                "La connaissance est le meilleur investissement que vous puissiez faire pour votre avenir."
              </blockquote>
              <h3>Conseils pratiques</h3>
              <p>
                Retrouvez prochainement nos conseils détaillés, les démarches à suivre et les ressources
                complémentaires sélectionnées par la rédaction de {SITE_NAME}.
              </p>
            </div>

            {/* Partage social */}
            <div className="mt-12 pt-8 border-t border-[#E8E3DC]">
              <SocialShare titre={article.titre} url={articleUrl} />
            </div>
          </div>
        </div>
      </article>

      {/* Articles liés */}
      <RelatedArticles articles={articlesLies} titre="Dans la même rubrique" />

      {/* Newsletter */}
      <NewsletterBlock />
    </>
  );
}
