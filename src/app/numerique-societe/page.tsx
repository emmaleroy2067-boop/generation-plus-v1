import type { Metadata } from "next";
import { PageRubrique } from "@/components/PageRubrique";

export const metadata: Metadata = {
  title: "Numérique & Société",
  description: "Apprivoiser le numérique sans complexe : smartphones, intelligence artificielle, cybersécurité, réseaux sociaux.",
};

export default function NumeriqueSocietePage() {
  return (
    <PageRubrique
      slug="numerique-societe"
      nom="Numérique & Société"
      description="Le numérique est partout. Apprenez à l'utiliser à votre avantage : IA, smartphones, démarches en ligne, vie privée. Tutos clairs, sans jargon."
    />
  );
}
