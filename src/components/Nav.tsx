"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { rubriquesListe } from "@/lib/design-system";
import { SITE_NAME, SITE_BASELINE } from "@/lib/constants";

const liens = rubriquesListe.map((r) => ({
  href: `/${r.slug}`,
  label: r.nom,
  couleur: r.couleur,
}));

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOuvert, setMenuOuvert] = useState(false);
  const [rubriquesOuvertes, setRubriquesOuvertes] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fermer le menu au clic extérieur
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOuvert(false);
        setRubriquesOuvertes(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Bloquer le scroll quand menu mobile ouvert
  useEffect(() => {
    document.body.style.overflow = menuOuvert ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOuvert]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "nav-scrolled" : "bg-[#F8F5EF]"
      }`}
      role="banner"
    >
      <div
        style={{ maxWidth: "1280px" }}
        className="mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex flex-col leading-none"
            aria-label={`${SITE_NAME} — Retour à l'accueil`}
          >
            <span
              style={{
                fontFamily: "var(--font-playfair)",
                fontSize: "1.85rem",
                fontStyle: "italic",
                fontWeight: 700,
                lineHeight: 1,
              }}
            >
              <span style={{ color: "#D42B2B" }}>{SITE_NAME.charAt(0)}</span>
              <span style={{ color: "#0A0A0A" }}>{SITE_NAME.slice(1)}</span>
            </span>
            <span
              className="hidden sm:block"
              style={{ fontFamily: "var(--font-barlow)", fontSize: "0.7rem", fontWeight: 300, letterSpacing: "2px", color: "#6B6357", marginTop: "2px" }}
            >
              {SITE_BASELINE}
            </span>
          </Link>

          {/* Navigation desktop */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Navigation principale"
            ref={menuRef}
          >
            <div className="relative">
              <button
                onClick={() => setRubriquesOuvertes((v) => !v)}
                className="flex items-center gap-1 px-4 py-2 text-[#0A0A0A] hover:text-[#D42B2B] transition-colors font-semibold"
                style={{ fontFamily: "var(--font-barlow)", fontSize: "0.875rem", letterSpacing: "0.04em", textTransform: "uppercase" }}
                aria-expanded={rubriquesOuvertes}
                aria-haspopup="true"
              >
                Rubriques
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  className={`transition-transform duration-200 ${rubriquesOuvertes ? "rotate-180" : ""}`}
                  aria-hidden="true"
                >
                  <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>

              {rubriquesOuvertes && (
                <div className="absolute top-full left-0 mt-1 bg-[#F8F5EF] border border-[#E8E3DC] shadow-editorial min-w-[280px] z-50">
                  {liens.map((lien) => (
                    <Link
                      key={lien.href}
                      href={lien.href}
                      onClick={() => setRubriquesOuvertes(false)}
                      className="flex items-center gap-3 px-5 py-3 text-[#0A0A0A] hover:bg-[#F2EBE0] transition-colors"
                      style={{ fontFamily: "var(--font-barlow)", fontSize: "0.9rem" }}
                    >
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: lien.couleur }}
                        aria-hidden="true"
                      />
                      {lien.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/activites"
              className="px-4 py-2 text-[#0A0A0A] hover:text-[#D42B2B] transition-colors font-semibold"
              style={{ fontFamily: "var(--font-barlow)", fontSize: "0.875rem", letterSpacing: "0.04em", textTransform: "uppercase" }}
            >
              Activités
            </Link>
            <Link
              href="/blog"
              className="px-4 py-2 text-[#0A0A0A] hover:text-[#D42B2B] transition-colors font-semibold"
              style={{ fontFamily: "var(--font-barlow)", fontSize: "0.875rem", letterSpacing: "0.04em", textTransform: "uppercase" }}
            >
              Blog
            </Link>

            {/* CTA newsletter */}
            <Link
              href="#newsletter"
              className="ml-4 px-5 py-2.5 bg-[#D42B2B] text-white font-bold hover:bg-[#B82424] transition-colors"
              style={{ fontFamily: "var(--font-barlow)", fontSize: "0.875rem", letterSpacing: "0.06em", textTransform: "uppercase" }}
            >
              Newsletter
            </Link>
          </nav>

          {/* Hamburger mobile */}
          <button
            className="lg:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOuvert((v) => !v)}
            aria-label={menuOuvert ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOuvert}
            aria-controls="menu-mobile"
          >
            <span
              className={`block w-6 h-0.5 bg-[#0A0A0A] transition-all duration-200 ${menuOuvert ? "rotate-45 translate-y-2" : ""}`}
            />
            <span
              className={`block w-6 h-0.5 bg-[#0A0A0A] transition-all duration-200 ${menuOuvert ? "opacity-0" : ""}`}
            />
            <span
              className={`block w-6 h-0.5 bg-[#0A0A0A] transition-all duration-200 ${menuOuvert ? "-rotate-45 -translate-y-2" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <div
        id="menu-mobile"
        className={`lg:hidden overflow-hidden transition-all duration-300 bg-[#F8F5EF] border-t border-[#E8E3DC] ${
          menuOuvert ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
        aria-hidden={!menuOuvert}
      >
        <nav className="px-4 py-6" aria-label="Navigation mobile">
          <p
            className="text-[#9B968F] font-semibold mb-3"
            style={{ fontFamily: "var(--font-barlow)", fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase" }}
          >
            Rubriques
          </p>
          <ul className="space-y-1 mb-6">
            {liens.map((lien) => (
              <li key={lien.href}>
                <Link
                  href={lien.href}
                  onClick={() => setMenuOuvert(false)}
                  className="flex items-center gap-3 py-2.5 text-[#0A0A0A] font-semibold"
                  style={{ fontFamily: "var(--font-barlow)", fontSize: "1.1rem" }}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: lien.couleur }}
                    aria-hidden="true"
                  />
                  {lien.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3">
            <Link
              href="/activites"
              onClick={() => setMenuOuvert(false)}
              className="py-2.5 font-semibold text-[#0A0A0A] border-t border-[#E8E3DC]"
              style={{ fontFamily: "var(--font-barlow)", fontSize: "1.1rem" }}
            >
              Activités
            </Link>
            <Link
              href="/blog"
              onClick={() => setMenuOuvert(false)}
              className="py-2.5 font-semibold text-[#0A0A0A] border-t border-[#E8E3DC]"
              style={{ fontFamily: "var(--font-barlow)", fontSize: "1.1rem" }}
            >
              Blog
            </Link>
            <Link
              href="#newsletter"
              onClick={() => setMenuOuvert(false)}
              className="mt-2 w-full text-center py-3 bg-[#D42B2B] text-white font-bold"
              style={{ fontFamily: "var(--font-barlow)", fontSize: "0.9rem", letterSpacing: "0.06em", textTransform: "uppercase" }}
            >
              Newsletter gratuite
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
