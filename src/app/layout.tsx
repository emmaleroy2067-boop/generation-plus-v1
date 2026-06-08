import type { Metadata } from "next";
import { Playfair_Display, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

// Google Fonts avec next/font
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

// Bebas Neue via @font-face dans globals.css (pas disponible en next/font)
// Fallback Impact en attendant l'intégration manuelle si besoin

export const metadata: Metadata = {
  title: {
    default: "Vivace — La vie, à pleine voix.",
    template: "%s — Vivace, la vie à pleine voix",
  },
  description:
    "Le magazine lifestyle 55+ en Occitanie. Bien vivre après 55 ans : activités, voyages, culture, patrimoine, bien-être. La vie, à pleine voix.",
  keywords: [
    "activités 55+ Occitanie",
    "bien vivre après 55 ans",
    "loisirs Montpellier Toulouse Nîmes",
    "silver économie Sud de France",
    "magazine lifestyle 55+ Occitanie",
    "nouvelle génération",
    "vie épanouie",
  ],
  authors: [{ name: "Vivace" }],
  creator: "Vivace",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Vivace",
    title: "Vivace — La vie, à pleine voix.",
    description: "Le magazine lifestyle 55+ en Occitanie. Bien vivre après 55 ans, à pleine voix.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vivace — La vie, à pleine voix.",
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
    <html lang="fr" className={`${playfair.variable} ${barlow.variable}`}>
      <head>
        {/* Bebas Neue via Google Fonts en import CSS direct */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap"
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
