// Design System — Génération+
// Tokens centralisés : couleurs, typographie, espacements, breakpoints

export const couleurs = {
  rouge: "#D42B2B",
  noir: "#0A0A0A",
  blancChaud: "#F8F5EF",
  beige: "#F2EBE0",
  grisLeger: "#E8E3DC",
  grisMoyen: "#9B968F",
  grisFonce: "#4A4540",
  taupe: "#6B6357", // baseline / éléments secondaires
} as const;

export const couleursRubriques: Record<string, string> = {
  "sante-vitalite": "#6B8F71",
  "argent-patrimoine": "#C8A45A",
  "voyages-evasion": "#2B5CE6",
  "loisirs-culture": "#7B68EE",
  "famille-transmission": "#E07850",
  "numerique-societe": "#2BBFB8",
  "bien-etre-psychologie": "#C87890",
  "blog": "#D42B2B",
} as const;

export const couleursRubriquesLight: Record<string, string> = {
  "sante-vitalite": "#EBF1EC",
  "argent-patrimoine": "#FAF3E4",
  "voyages-evasion": "#E8EEFA",
  "loisirs-culture": "#EDEAFA",
  "famille-transmission": "#FAF0EA",
  "numerique-societe": "#E8F8F7",
  "bien-etre-psychologie": "#FAF0F3",
  "blog": "#FDE8E8",
} as const;

export const nomRubriques: Record<string, string> = {
  "sante-vitalite": "Santé & Vitalité",
  "argent-patrimoine": "Argent & Patrimoine",
  "voyages-evasion": "Voyages & Évasion",
  "loisirs-culture": "Loisirs & Culture",
  "famille-transmission": "Famille & Transmission",
  "numerique-societe": "Numérique & Société",
  "bien-etre-psychologie": "Bien-être & Psychologie",
} as const;

export const rubriquesListe = [
  { slug: "sante-vitalite", nom: "Santé & Vitalité", couleur: "#6B8F71" },
  { slug: "argent-patrimoine", nom: "Argent & Patrimoine", couleur: "#C8A45A" },
  { slug: "voyages-evasion", nom: "Voyages & Évasion", couleur: "#2B5CE6" },
  { slug: "loisirs-culture", nom: "Loisirs & Culture", couleur: "#7B68EE" },
  { slug: "famille-transmission", nom: "Famille & Transmission", couleur: "#E07850" },
  { slug: "numerique-societe", nom: "Numérique & Société", couleur: "#2BBFB8" },
  { slug: "bien-etre-psychologie", nom: "Bien-être & Psychologie", couleur: "#C87890" },
] as const;

export const typographie = {
  // Familles
  playfair: "var(--font-playfair), Georgia, serif",
  bebas: "var(--font-bebas), Impact, sans-serif",
  barlow: "var(--font-barlow), Arial Condensed, sans-serif",
  // Tailles display (utiliser avec font-playfair)
  displayXl: "clamp(3rem, 6vw, 5rem)",
  displayLg: "clamp(2.5rem, 4.5vw, 4rem)",
  displayMd: "clamp(2rem, 3.5vw, 3rem)",
  // Titres
  headingXl: "clamp(1.75rem, 3vw, 2.5rem)",
  headingLg: "clamp(1.5rem, 2.5vw, 2rem)",
  headingMd: "clamp(1.25rem, 2vw, 1.5rem)",
  headingSm: "1.125rem",
  // Corps (minimum 17px pour accessibilité 55+)
  bodyLg: "1.125rem",
  bodyMd: "1rem",
  bodySm: "0.9375rem",
  caption: "0.8125rem",
  overline: "0.75rem",
} as const;

export const espacements = {
  // Base 4px
  xs: "0.25rem",   // 4px
  sm: "0.5rem",    // 8px
  md: "1rem",      // 16px
  lg: "1.5rem",    // 24px
  xl: "2rem",      // 32px
  "2xl": "2.5rem", // 40px
  "3xl": "3rem",   // 48px
  "4xl": "4rem",   // 64px
  "5xl": "5rem",   // 80px
  "6xl": "6rem",   // 96px
  "8xl": "8rem",   // 128px
} as const;

export const breakpoints = {
  mobile: 375,
  tablet: 768,
  desktop: 1280,
  wide: 1440,
} as const;

export const difficulteLabels: Record<string, string> = {
  facile: "Facile",
  intermediaire: "Intermédiaire",
  avance: "Avancé",
} as const;

export const difficulteColors: Record<string, string> = {
  facile: "#6B8F71",
  intermediaire: "#C8A45A",
  avance: "#D42B2B",
} as const;
