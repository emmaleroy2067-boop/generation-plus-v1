import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { SITE_NAME, SITE_BASELINE } from "@/lib/constants";

// Polices Google chargées via <link> CSS direct (voir <head> ci-dessous).
// Les variables --font-playfair / --font-barlow / --font-bebas sont définies
// dans globals.css. On évite next/font/google qui bloque le démarrage de
// `next dev` (fetch des polices au build).

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME} — ${SITE_BASELINE}`,
    template: `%s — ${SITE_NAME}, ${SITE_BASELINE.toLowerCase().replace(/\.$/, "")}`,
  },
  description:
    "Le magazine lifestyle 55+ en Occitanie. Bien vivre après 55 ans : activités, voyages, culture, patrimoine, bien-être. Santé, vitalité & art de vivre.",
  keywords: [
    "activités 55+ Occitanie",
    "bien vivre après 55 ans",
    "loisirs Montpellier Toulouse Nîmes",
    "silver économie Sud de France",
    "magazine lifestyle 55+ Occitanie",
    "nouvelle génération",
    "vie épanouie",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: SITE_NAME,
    title: `${SITE_NAME} — ${SITE_BASELINE}`,
    description: "Le magazine lifestyle 55+ en Occitanie. Bien vivre après 55 ans, santé, vitalité & art de vivre.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — ${SITE_BASELINE}`,
    description: "Le magazine lifestyle 55+ en Occitanie.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <head>
        {/* Polices Google via import CSS direct (chargement runtime, non bloquant) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow+Condensed:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {/* Skip link — accessibilité clavier */}
        <a href="#contenu-principal" className="skip-link">
          Aller au contenu principal
        </a>
        <Nav />
        <main id="contenu-principal" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
