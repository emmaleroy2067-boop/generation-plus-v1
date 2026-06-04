import type { Metadata } from "next";
import { PageRubrique } from "@/components/PageRubrique";

export const metadata: Metadata = {
  title: "Santé & Vitalité",
  description: "Conseils santé, nutrition, activité physique et prévention pour les 50+ : restez en forme et en pleine vitalité.",
};

export default function SanteVitaliePage() {
  return (
    <PageRubrique
      slug="sante-vitalite"
      nom="Santé & Vitalité"
      description="Prenez soin de vous avec des conseils validés par des experts : nutrition, activité physique, sommeil, prévention. Parce que la santé est le premier luxe."
    />
  );
}
