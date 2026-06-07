import React from "react";
import Link from "next/link";
import { couleursRubriques, couleursRubriquesLight, nomRubriques } from "@/lib/design-system";

interface BadgeProps {
  rubrique: string;
  className?: string;
  asLink?: boolean;
}

export function Badge({ rubrique, className = "", asLink = false }: BadgeProps) {
  const couleur = couleursRubriques[rubrique] || "#D42B2B";
  const couleurLight = couleursRubriquesLight[rubrique] || "#FDE8E8";
  const nom = nomRubriques[rubrique as keyof typeof nomRubriques] || rubrique;

  const style: React.CSSProperties = {
    backgroundColor: couleurLight,
    color: couleur,
    borderColor: `${couleur}40`,
  };

  const classes = [
    "tag-rubrique",
    "border",
    "font-semibold",
    "no-underline",
    "transition-opacity hover:opacity-80",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (asLink) {
    return (
      <Link href={`/${rubrique}`} className={classes} style={style}>
        {nom}
      </Link>
    );
  }

  return (
    <span className={classes} style={style}>
      {nom}
    </span>
  );
}
