import type { Metadata } from "next";
import { ActiviteCard } from "@/components/ActiviteCard";
import { NewsletterBlock } from "@/components/NewsletterBlock";
import { activitesMock } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Activités",
  description: "Randonnées, ateliers, formations, yoga... Trouvez des activités près de chez vous pour rester actif et découvrir de nouvelles passions.",
};

const categories = [
  { slug: "sport-bien-etre", label: "Sport & Bien-être" },
  { slug: "culture-art", label: "Culture & Art" },
  { slug: "numerique-formation", label: "Numérique & Formation" },
  { slug: "nature-jardinage", label: "Nature & Jardinage" },
  { slug: "gastronomie", label: "Gastronomie" },
  { slug: "benevolat-solidarite", label: "Bénévolat & Solidarité" },
];

export default function ActivitesPage() {
  const activitesParCategorie = categories.map((cat) => ({
    ...cat,
    activites: activitesMock.filter((a) => a.categorie === cat.slug),
  })).filter((cat) => cat.activites.length > 0);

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
              Activités
            </h1>
            <p
              className="text-[#9B968F] mt-2 max-w-2xl"
              style={{ fontFamily: "var(--font-barlow)", fontSize: "1.1rem", lineHeight: "1.65" }}
            >
              Randonnées, ateliers créatifs, formations numériques, yoga... Bougez, apprenez et rencontrez d'autres passionnés près de chez vous.
            </p>
          </div>
        </div>
      </div>

      {/* Toutes les activités */}
      <section className="section-pad bg-[#F8F5EF]">
        <div style={{ maxWidth: "1280px" }} className="mx-auto px-4 sm:px-6 lg:px-8">
          {activitesMock.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {activitesMock.map((activite) => (
                <ActiviteCard key={activite._id} activite={activite} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p
                className="text-[#9B968F]"
                style={{ fontFamily: "var(--font-barlow)", fontSize: "1.1rem" }}
              >
                Les premières activités arrivent très bientôt.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Par catégorie */}
      {activitesParCategorie.map((cat) => (
        <section
          key={cat.slug}
          className="section-pad bg-[#F2EBE0]"
          aria-labelledby={`cat-${cat.slug}`}
        >
          <div style={{ maxWidth: "1280px" }} className="mx-auto px-4 sm:px-6 lg:px-8">
            <header className="mb-8">
              <span className="ligne-rouge mb-3 block" aria-hidden="true" />
              <h2
                id={`cat-${cat.slug}`}
                style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(1.5rem, 2.5vw, 2rem)", fontStyle: "italic" }}
              >
                {cat.label}
              </h2>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {cat.activites.map((activite) => (
                <ActiviteCard key={activite._id} activite={activite} />
              ))}
            </div>
          </div>
        </section>
      ))}

      <NewsletterBlock />
    </>
  );
}
