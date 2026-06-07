"use client";

import React, { useState } from "react";

export function NewsletterBlock() {
  const [email, setEmail] = useState("");
  const [statut, setStatut] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatut("loading");
    // Simulation (à remplacer par un appel API réel)
    await new Promise((r) => setTimeout(r, 800));
    setStatut("success");
  }

  return (
    <section
      id="newsletter"
      className="relative overflow-hidden"
      aria-labelledby="newsletter-titre"
      style={{ minHeight: "340px" }}
    >
      {/* Split fond rouge / noir */}
      <div className="absolute inset-0 flex" aria-hidden="true">
        <div className="w-1/2 bg-[#D42B2B]" />
        <div className="w-1/2 bg-[#0A0A0A]" />
      </div>

      <div
        className="relative z-10 flex flex-col lg:flex-row items-stretch"
        style={{ maxWidth: "1280px", margin: "0 auto" }}
      >
        {/* Colonne gauche — texte sur rouge */}
        <div className="flex-1 bg-[#D42B2B] px-8 lg:px-16 py-16 flex flex-col justify-center">
          <span
            className="text-white/60 mb-2 block"
            style={{ fontFamily: "var(--font-bebas)", fontSize: "0.85rem", letterSpacing: "0.15em" }}
          >
            Newsletter
          </span>
          <h2
            id="newsletter-titre"
            className="text-white mb-4"
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
              fontStyle: "italic",
              lineHeight: "1.15",
            }}
          >
            Les meilleures histoires, chaque semaine.
          </h2>
          <p
            className="text-white/80"
            style={{ fontFamily: "var(--font-barlow)", fontSize: "1.05rem", lineHeight: "1.65" }}
          >
            Rejoignez 12 000 lecteurs qui recoivent chaque vendredi notre sélection éditoriale — articles, activités et conseils pratiques pour vivre pleinement.
          </p>
          {/* Points de confiance */}
          <ul className="mt-6 space-y-2" style={{ fontFamily: "var(--font-barlow)", fontSize: "0.9rem" }}>
            {["Gratuit, sans publicité", "Désinscription en un clic", "Zéro spam garanti"].map((item) => (
              <li key={item} className="flex items-center gap-2 text-white/80">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2 7L6 11L12 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Colonne droite — formulaire sur noir */}
        <div className="flex-1 bg-[#0A0A0A] px-8 lg:px-16 py-16 flex flex-col justify-center">
          {statut === "success" ? (
            <div className="text-center">
              <div
                className="w-16 h-16 rounded-full border-2 border-[#D42B2B] flex items-center justify-center mx-auto mb-5"
                aria-hidden="true"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D42B2B" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M5 12l5 5L20 7" />
                </svg>
              </div>
              <h3
                className="text-[#F8F5EF] mb-2"
                style={{ fontFamily: "var(--font-playfair)", fontSize: "1.5rem", fontStyle: "italic" }}
              >
                Vous êtes inscrit !
              </h3>
              <p className="text-[#9B968F]" style={{ fontFamily: "var(--font-barlow)", fontSize: "1rem" }}>
                Votre première newsletter arrive vendredi.
              </p>
            </div>
          ) : (
            <>
              <h3
                className="text-[#F8F5EF] mb-2"
                style={{ fontFamily: "var(--font-playfair)", fontSize: "1.5rem", fontStyle: "italic" }}
              >
                Votre adresse email
              </h3>
              <p className="text-[#9B968F] mb-8" style={{ fontFamily: "var(--font-barlow)", fontSize: "0.95rem" }}>
                Inscription en 5 secondes.
              </p>
              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-4">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Adresse email
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="prenom.nom@email.fr"
                    required
                    aria-required="true"
                    autoComplete="email"
                    className="w-full px-5 py-4 bg-[#1A1A1A] border border-[#2A2A2A] text-[#F8F5EF] placeholder-[#4A4540] focus:outline-none focus:border-[#D42B2B] transition-colors"
                    style={{ fontFamily: "var(--font-barlow)", fontSize: "1rem" }}
                  />
                </div>
                <button
                  type="submit"
                  disabled={statut === "loading"}
                  className="w-full py-4 bg-[#D42B2B] text-white font-bold hover:bg-[#B82424] disabled:opacity-60 transition-colors"
                  style={{ fontFamily: "var(--font-barlow)", fontSize: "0.95rem", letterSpacing: "0.06em", textTransform: "uppercase" }}
                  aria-label="S'inscrire à la newsletter"
                >
                  {statut === "loading" ? "Inscription..." : "Je m'inscris gratuitement"}
                </button>
              </form>
              <p
                className="text-[#4A4540] mt-4 text-center"
                style={{ fontFamily: "var(--font-barlow)", fontSize: "0.8rem" }}
              >
                En vous inscrivant, vous acceptez notre{" "}
                <a href="/politique-confidentialite" className="underline hover:text-[#9B968F] transition-colors">
                  politique de confidentialité
                </a>
                .
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
