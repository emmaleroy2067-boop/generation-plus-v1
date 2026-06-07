import type { Metadata } from "next";
import { PageRubrique } from "@/components/PageRubrique";

export const metadata: Metadata = {
  title: "Argent & Patrimoine",
  description: "Gestion de patrimoine, retraite, immobilier, placements financiers : les clés pour sécuriser et faire fructifier votre capital.",
};

export default function ArgentPatrimoinePage() {
  return (
    <PageRubrique
      slug="argent-patrimoine"
      nom="Argent & Patrimoine"
      description="Optimisez votre retraite, gérez votre patrimoine intelligemment, anticipez la transmission. Nos experts financiers vous guident avec clarté."
    />
  );
}
