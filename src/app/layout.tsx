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
    default: "Les Belles Années — Le magazine de la génération épanouie",
    template: "%s | Les Belles Années",
  },
  description:
    "Santé, voyages, culture, patrimoine, bien-être : le magazine digital pour les 50+ actifs, cultivés et connectés. Vivez pleinement chaque jour.",
  keywords: ["silver économie", "retraite active", "senior", "50+", "magazine", "santé", "voyages", "patrimoine"],
  authors: [{ name: "Les Belles Années" }],
  creator: "Les Belles Années",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Les Belles Années",
    title: "Les Belles Années — Le magazine de la génération épanouie",
    description: "Santé, voyages, culture, patrimoine, bien-être : le magazine digital pour les 50+ actifs.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Les Belles Années",
    description: "Le magazine de la génération épanouie",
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
