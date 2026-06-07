import type { Metadata } from "next";
import { PageRubrique } from "@/components/PageRubrique";

export const metadata: Metadata = {
  title: "Voyages & Évasion",
  description: "Destinations de rêve, conseils pratiques et témoignages de voyageurs : partez à l'aventure à tout âge.",
};

export default function VoyagesEvasionPage() {
  return (
    <PageRubrique
      slug="voyages-evasion"
      nom="Voyages & Évasion"
      description="Destinations d'exception, séjours bien-être, voyages en famille ou entre amis : explorez le monde avec sérénité. Conseils pratiques, reportages et coups de coeur."
    />
  );
}
