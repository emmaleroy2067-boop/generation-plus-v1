import type { Metadata } from "next";
import { PageRubrique } from "@/components/PageRubrique";

export const metadata: Metadata = {
  title: "Famille & Transmission",
  description: "Relations avec vos enfants et petits-enfants, succession, transmission de valeurs : tout sur les liens familiaux qui comptent.",
};

export default function FamilleTransmissionPage() {
  return (
    <PageRubrique
      slug="famille-transmission"
      nom="Famille & Transmission"
      description="Les relations familiales, la transmission des valeurs, les moments qui comptent. Comment créer des liens solides entre générations et préparer l'avenir avec sérénité."
    />
  );
}
