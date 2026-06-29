import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterBlock } from "@/components/NewsletterBlock";
import { rubriquesListe } from "@/lib/design-system";
import { SITE_NAME, SITE_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "À propos",
  description: `Qui sommes-nous ? La rédaction de ${SITE_NAME}, notre mission et notre vision d'un magazine lifestyle 55+ ancré en Occitanie.`,
};

export default function AProposPage() {
  return (
    <>
      <div className="pt-16 lg:pt-20">
        {/* Hero éditorial */}
        <header className="bg-[#0A0A0A] py-24 lg:py-36">
          <div style={{ maxWidth: "760px" }} className="mx-auto px-4 text-center">
            <span
              className="text-[#D42B2B] block mb-4"
              style={{ fontFamily: "var(--font-bebas)", fontSize: "0.85rem", letterSpacing: "0.15em" }}
            >
              Notre histoire
            </span>
            <h1
              className="text-[#F8F5EF] mb-6"
              style={{
                fontFamily: "var(--font-playfair)",
                fontSize: "clamp(2.5rem, 5vw, 4rem)",
                fontStyle: "italic",
                lineHeight: "1.1",
              }}
            >
              Le magazine qui vous ressemble.
            </h1>
            <p
              className="text-[#9B968F]"
              style={{ fontFamily: "var(--font-barlow)", fontSize: "1.15rem", lineHeight: "1.7" }}
            >
              {SITE_NAME} est né d'une conviction simple : passé 55 ans, la vie se vit pleinement — santé, vitalité & art de vivre. Sans filtre, sans limite.
            </p>
          </div>
        </header>

        {/* Mission */}
        <section className="section-pad bg-[#F8F5EF]" aria-labelledby="mission-titre">
          <div style={{ maxWidth: "760px" }} className="mx-auto px-4 sm:px-6">
            <span className="ligne-rouge mb-4 block" aria-hidden="true" />
            <h2
              id="mission-titre"
              className="mb-6"
              style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontStyle: "italic" }}
            >
              Notre mission
            </h2>
            <div className="article-body">
              <p>
                Nous créons un espace éditorial de référence pour une nouvelle génération qui refuse les clichés. Nos lecteurs sont actifs, libres et curieux — ils voyagent, investissent, créent, apprennent, aiment et profitent pleinement de la vie, ici en Occitanie et au-delà.
              </p>
              <p>
                Notre promesse : un journalisme exigeant, chaleureux et jamais condescendant. Nous parlons à des adultes cultivés et pleins d'énergie, jamais à des clichés.
              </p>
              <h3>Ce en quoi nous croyons</h3>
              <p>
                L'âge est un chiffre. La vitalité, l'ouverture d'esprit et la curiosité ne connaissent pas de limite. Nous sommes là pour nourrir tout cela.
              </p>
              <p>
                Chaque article publié dans {SITE_NAME} répond à une seule question : est-ce que cela aide vraiment nos lecteurs à vivre mieux, avec plus de vitalité ?
              </p>
            </div>
          </div>
        </section>

        {/* Rubriques */}
        <section className="section-pad bg-[#F2EBE0]" aria-labelledby="rubriques-liste-titre">
          <div style={{ maxWidth: "1280px" }} className="mx-auto px-4 sm:px-6 lg:px-8">
            <header className="mb-10 text-center">
              <span className="ligne-rouge mb-3 mx-auto block" aria-hidden="true" />
              <h2
                id="rubriques-liste-titre"
                style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(1.5rem, 2.5vw, 2rem)", fontStyle: "italic" }}
              >
                Nos {rubriquesListe.length} rubriques
              </h2>
            </header>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {rubriquesListe.map((r) => (
                <Link
                  key={r.slug}
                  href={`/${r.slug}`}
                  className="flex items-center gap-4 p-5 bg-white border border-[#E8E3DC] hover:shadow-card-hover transition-all group"
                >
                  <div
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: r.couleur }}
                    aria-hidden="true"
                  />
                  <span
                    className="font-semibold text-[#0A0A0A] group-hover:text-[#D42B2B] transition-colors"
                    style={{ fontFamily: "var(--font-barlow)", fontSize: "1rem" }}
                  >
                    {r.nom}
                  </span>
                  <span className="ml-auto text-[#9B968F] group-hover:translate-x-1 transition-transform" aria-hidden="true">
                    &rarr;
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="section-pad bg-[#F8F5EF]" aria-labelledby="contact-titre">
          <div style={{ maxWidth: "760px" }} className="mx-auto px-4 sm:px-6 text-center">
            <span className="ligne-rouge mb-4 mx-auto block" aria-hidden="true" />
            <h2
              id="contact-titre"
              className="mb-4"
              style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(1.5rem, 2.5vw, 2rem)", fontStyle: "italic" }}
            >
              Nous contacter
            </h2>
            <p
              className="text-[#4A4540] mb-8"
              style={{ fontFamily: "var(--font-barlow)", fontSize: "1rem", lineHeight: "1.7" }}
            >
              Une question, une suggestion éditoriale, un partenariat ? Notre équipe vous répond avec plaisir.
            </p>
            <a
              href={`mailto:${SITE_EMAIL}`}
              className="inline-block px-8 py-4 bg-[#D42B2B] text-white font-bold hover:bg-[#B82424] transition-colors"
              style={{ fontFamily: "var(--font-barlow)", fontSize: "0.9rem", letterSpacing: "0.06em", textTransform: "uppercase" }}
            >
              {SITE_EMAIL}
            </a>
          </div>
        </section>
      </div>

      <NewsletterBlock />
    </>
  );
}
