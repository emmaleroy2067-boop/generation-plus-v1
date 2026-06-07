import type { Metadata } from "next";
import { PageRubrique } from "@/components/PageRubrique";

export const metadata: Metadata = {
  title: "Loisirs & Culture",
  description: "Musique, peinture, lecture, jardinage, gastronomie : cultivez vos passions et découvrez-en de nouvelles.",
};

export default function LoisirsCulturePage() {
  return (
    <PageRubrique
      slug="loisirs-culture"
      nom="Loisirs & Culture"
      description="Cinéma, musique, jardinage, gastronomie, jeux... Les loisirs nourrissent l'esprit et le coeur. Découvrez de nouvelles passions ou approfondissez les vôtres."
    />
  );
}
