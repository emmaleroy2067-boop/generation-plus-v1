import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { NewsletterBlock } from "@/components/NewsletterBlock";
import { activitesMock } from "@/lib/mock-data";
import { difficulteLabels, difficulteColors } from "@/lib/design-system";
import { SITE_NAME, SITE_URL } from "@/lib/constants";

interface ActivitePageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: ActivitePageProps): Promise<Metadata> {
  const activite = activitesMock.find((a) => a.slug.current === params.slug);
  if (!activite) return { title: "Activité introuvable" };

  return {
    title: `${activite.nom} — ${activite.ville}`,
    description: activite.description,
    openGraph: {
      title: activite.nom,
      description: activite.description,
      type: "article",
      images: [{ url: activite.image.url, alt: activite.image.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: activite.nom,
      description: activite.description,
      images: [activite.image.url],
    },
  };
}

export async function generateStaticParams() {
  return activitesMock.map((a) => ({ slug: a.slug.current }));
}

export default function ActivitePage({ params }: ActivitePageProps) {
  const activite = activitesMock.find((a) => a.slug.current === params.slug);
  if (!activite) notFound();

  const {
    nom, categorie, ville, departement, region, duree,
    difficulte, nombrePlaces, description, prix, image,
  } = activite;

  const badgeDifficulte = difficulte ? difficulteLabels[difficulte] : null;
  const couleurDifficulte = difficulte ? difficulteColors[difficulte] : "#9B968F";
  const categorieLabel = categorie.replace(/-/g, " & ");

  const autresActivites = activitesMock
    .filter((a) => a.slug.current !== activite.slug.current)
    .slice(0, 3);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || SITE_URL;

  // Schema.org Event
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: nom,
    description,
    image: image.url,
    location: {
      "@type": "Place",
      name: `${ville}${departement ? `, ${departement}` : ""}`,
      address: [ville, departement, region].filter(Boolean).join(", "),
    },
    ...(typeof prix === "number"
      ? {
          offers: {
            "@type": "Offer",
            price: prix,
            priceCurrency: "EUR",
            availability: "https://schema.org/InStock",
          },
        }
      : {}),
    organizer: { "@type": "Organization", name: SITE_NAME, url: siteUrl },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="pt-16 lg:pt-20">
        {/* Image principale */}
        <div className="relative w-full bg-[#0A0A0A]" style={{ height: "50vh", minHeight: "360px" }}>
          <Image
            src={image.url}
            alt={image.alt}
            fill
            className="object-cover opacity-85"
            priority
            sizes="100vw"
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to bottom, rgba(10,10,10,0) 40%, rgba(10,10,10,0.6) 100%)" }}
            aria-hidden="true"
          />
          {/* Badges superposés */}
          <div className="absolute bottom-4 left-4 flex gap-2 flex-wrap">
            {region === "Occitanie" && (
              <span
                className="px-3 py-1 bg-[#D42B2B] text-white text-xs font-bold uppercase"
                style={{ fontFamily: "var(--font-barlow)", letterSpacing: "0.08em" }}
              >
                Occitanie
              </span>
            )}
            {badgeDifficulte && (
              <span
                className="px-3 py-1 text-white text-xs font-bold uppercase"
                style={{ fontFamily: "var(--font-barlow)", backgroundColor: couleurDifficulte, letterSpacing: "0.08em" }}
              >
                {badgeDifficulte}
              </span>
            )}
            {prix === 0 && (
              <span
                className="px-3 py-1 bg-[#6B8F71] text-white text-xs font-bold uppercase"
                style={{ fontFamily: "var(--font-barlow)", letterSpacing: "0.08em" }}
              >
                Gratuit
              </span>
            )}
          </div>
        </div>

        {/* Contenu */}
        <div className="bg-[#F8F5EF]">
          <div style={{ maxWidth: "820px" }} className="mx-auto px-4 sm:px-6 py-10 lg:py-14">
            <Breadcrumb
              items={[
                { label: "Accueil", href: "/" },
                { label: "Activités", href: "/activites" },
                { label: nom },
              ]}
            />

            {/* Catégorie */}
            <span
              className="text-[#9B968F] mt-4 mb-3 block uppercase"
              style={{ fontFamily: "var(--font-barlow)", fontSize: "0.8rem", letterSpacing: "0.1em" }}
            >
              {categorieLabel}
            </span>

            {/* Titre */}
            <h1
              className="text-[#0A0A0A] mb-6"
              style={{
                fontFamily: "var(--font-playfair)",
                fontSize: "clamp(1.9rem, 4vw, 3rem)",
                fontStyle: "italic",
                lineHeight: "1.1",
              }}
            >
              {nom}
            </h1>

            {/* Infos pratiques */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8 pb-8 border-b border-[#E8E3DC]">
              <div>
                <p className="text-[#9B968F] mb-1" style={{ fontFamily: "var(--font-barlow)", fontSize: "0.75rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>Lieu</p>
                <p className="font-semibold text-[#0A0A0A]" style={{ fontFamily: "var(--font-barlow)", fontSize: "0.95rem" }}>
                  {ville}{departement ? `, ${departement}` : ""}
                </p>
              </div>
              {duree && (
                <div>
                  <p className="text-[#9B968F] mb-1" style={{ fontFamily: "var(--font-barlow)", fontSize: "0.75rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>Durée</p>
                  <p className="font-semibold text-[#0A0A0A]" style={{ fontFamily: "var(--font-barlow)", fontSize: "0.95rem" }}>{duree}</p>
                </div>
              )}
              {nombrePlaces && (
                <div>
                  <p className="text-[#9B968F] mb-1" style={{ fontFamily: "var(--font-barlow)", fontSize: "0.75rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>Places</p>
                  <p className="font-semibold text-[#0A0A0A]" style={{ fontFamily: "var(--font-barlow)", fontSize: "0.95rem" }}>{nombrePlaces}</p>
                </div>
              )}
              <div>
                <p className="text-[#9B968F] mb-1" style={{ fontFamily: "var(--font-barlow)", fontSize: "0.75rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>Tarif</p>
                <p className="font-semibold text-[#D42B2B]" style={{ fontFamily: "var(--font-barlow)", fontSize: "0.95rem" }}>
                  {prix === 0 ? "Gratuit" : typeof prix === "number" ? `${prix} €` : "Sur demande"}
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="article-body">
              <p style={{ fontSize: "1.15rem", lineHeight: "1.7" }}>{description}</p>
              <p className="text-[#9B968F]" style={{ fontFamily: "var(--font-barlow)", fontSize: "0.9rem", marginTop: "1.5rem" }}>
                Cette activité est proposée dans le cadre des sorties {SITE_NAME} en {region || "région"}.
                Pour réserver ou obtenir plus d&apos;informations, contactez l&apos;organisateur via la page contact.
              </p>
            </div>

            {/* Retour */}
            <div className="mt-10 pt-8 border-t border-[#E8E3DC]">
              <Link
                href="/activites"
                className="inline-flex items-center gap-2 text-[#D42B2B] font-bold hover:underline"
                style={{ fontFamily: "var(--font-barlow)", fontSize: "0.9rem", letterSpacing: "0.04em", textTransform: "uppercase" }}
              >
                ← Toutes les activités
              </Link>
            </div>
          </div>
        </div>
      </article>

      {/* Autres activités */}
      {autresActivites.length > 0 && (
        <section className="bg-white border-t border-[#E8E3DC]">
          <div style={{ maxWidth: "1280px" }} className="mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h2
              className="mb-6 text-[#0A0A0A]"
              style={{ fontFamily: "var(--font-playfair)", fontSize: "1.6rem", fontStyle: "italic" }}
            >
              D&apos;autres activités à découvrir
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {autresActivites.map((a) => (
                <Link
                  key={a.slug.current}
                  href={`/activites/${a.slug.current}`}
                  className="group block bg-[#F8F5EF] border border-[#E8E3DC] hover:border-transparent hover:shadow-card-hover transition-all duration-300"
                >
                  <div className="relative aspect-[3/2] overflow-hidden">
                    <Image
                      src={a.image.url}
                      alt={a.image.alt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-4">
                    <h3
                      className="text-[#0A0A0A] group-hover:text-[#D42B2B] transition-colors"
                      style={{ fontFamily: "var(--font-playfair)", fontSize: "1.05rem", fontStyle: "italic", lineHeight: "1.3" }}
                    >
                      {a.nom}
                    </h3>
                    <p className="text-[#9B968F] mt-1" style={{ fontFamily: "var(--font-barlow)", fontSize: "0.85rem" }}>
                      {a.ville}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <NewsletterBlock />
    </>
  );
}
