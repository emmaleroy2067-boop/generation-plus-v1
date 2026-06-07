import type { Metadata } from "next";
import { PageRubrique } from "@/components/PageRubrique";

export const metadata: Metadata = {
  title: "Bien-être & Psychologie",
  description: "Méditation, gestion du stress, relations, bonheur : cultivez votre équilibre intérieur avec nos experts.",
};

export default function BienEtrePsychologiePage() {
  return (
    <PageRubrique
      slug="bien-etre-psychologie"
      nom="Bien-être & Psychologie"
      description="Méditation, sophrologie, relations, gestion des émotions... Le bien-être mental est aussi important que la santé physique. Explorez les chemins vers l'équilibre."
    />
  );
}
