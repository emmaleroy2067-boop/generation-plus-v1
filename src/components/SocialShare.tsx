"use client";

import React, { useState } from "react";

interface SocialShareProps {
  titre: string;
  url: string;
}

export function SocialShare({ titre, url }: SocialShareProps) {
  const [copie, setCopie] = useState(false);

  const urlEncode = encodeURIComponent(url);
  const titreEncode = encodeURIComponent(titre);

  async function copierLien() {
    try {
      await navigator.clipboard.writeText(url);
      setCopie(true);
      setTimeout(() => setCopie(false), 2500);
    } catch {
      // Fallback si clipboard non disponible
    }
  }

  return (
    <div className="flex items-center gap-3">
      <span
        className="text-[#9B968F] font-semibold"
        style={{ fontFamily: "var(--font-barlow)", fontSize: "0.8rem", letterSpacing: "0.08em", textTransform: "uppercase" }}
      >
        Partager
      </span>

      {/* Facebook */}
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${urlEncode}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Partager sur Facebook"
        className="w-9 h-9 flex items-center justify-center border border-[#E8E3DC] text-[#9B968F] hover:border-[#D42B2B] hover:text-[#D42B2B] transition-colors"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
        </svg>
      </a>

      {/* LinkedIn */}
      <a
        href={`https://www.linkedin.com/shareArticle?mini=true&url=${urlEncode}&title=${titreEncode}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Partager sur LinkedIn"
        className="w-9 h-9 flex items-center justify-center border border-[#E8E3DC] text-[#9B968F] hover:border-[#D42B2B] hover:text-[#D42B2B] transition-colors"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      </a>

      {/* Copier le lien */}
      <button
        onClick={copierLien}
        aria-label={copie ? "Lien copié !" : "Copier le lien de l'article"}
        className="w-9 h-9 flex items-center justify-center border border-[#E8E3DC] text-[#9B968F] hover:border-[#D42B2B] hover:text-[#D42B2B] transition-colors relative"
        type="button"
      >
        {copie ? (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M5 12l5 5L20 7" />
          </svg>
        ) : (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
          </svg>
        )}
        {copie && (
          <span
            className="absolute -top-9 left-1/2 -translate-x-1/2 bg-[#0A0A0A] text-white px-3 py-1 whitespace-nowrap"
            style={{ fontFamily: "var(--font-barlow)", fontSize: "0.75rem" }}
            role="status"
          >
            Lien copié !
          </span>
        )}
      </button>
    </div>
  );
}
