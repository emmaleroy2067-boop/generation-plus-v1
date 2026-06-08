import type { Metadata } from "next";
import { ActivitesExplorer } from "@/components/ActivitesExplorer";
import { NewsletterBlock } from "@/components/NewsletterBlock";
import { activitesMock } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Activités en Occitanie",
  description: "Randonnées, ateliers, formations, yoga... Les activités 55+ en Occitanie, de Montpellier à Toulouse. Vivez fort, près de chez vous.",
  keywords: ["activités 55+ Occitanie", "loisirs Montpellier Toulouse Nîmes", "sorties Occitanie"],
};

export default function ActivitesPage() {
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
              Activités en Occitanie
            </h1>
            <p
              className="text-[#9B968F] mt-2 max-w-2xl"
              style={{ fontFamily: "var(--font-barlow)", fontSize: "1.1rem", lineHeight: "1.65" }}
            >
              Randonnées, ateliers créatifs, formations, yoga... De Montpellier à Toulouse, bougez, apprenez et rencontrez d'autres passionnés partout en Occitanie.
            </p>
          </div>
        </div>
      </div>

      {/* Explorateur filtrable par département */}
      <section className="section-pad bg-[#F8F5EF]">
        <div style={{ maxWidth: "1280px" }} className="mx-auto px-4 sm:px-6 lg:px-8">
          <ActivitesExplorer activites={activitesMock} />
        </div>
      </section>

      <NewsletterBlock />
    </>
  );
}
