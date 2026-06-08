"use client";

import React, { useMemo, useState } from "react";
import { ActiviteCard } from "@/components/ActiviteCard";
import type { ActiviteMock } from "@/lib/mock-data";

interface ActivitesExplorerProps {
  activites: ActiviteMock[];
}

export function ActivitesExplorer({ activites }: ActivitesExplorerProps) {
  const departements = useMemo(() => {
    const set = new Set<string>();
    activites.forEach((a) => a.departement && set.add(a.departement));
    return Array.from(set).sort((a, b) => a.localeCompare(b, "fr"));
  }, [activites]);

  const [departementActif, setDepartementActif] = useState<string | null>(null);

  const activitesFiltrees = departementActif
    ? activites.filter((a) => a.departement === departementActif)
    : activites;

  const boutonBase =
    "min-h-[48px] px-5 py-2.5 border font-semibold transition-colors";
  const boutonStyle = {
    fontFamily: "var(--font-barlow)",
    fontSize: "0.9rem",
    letterSpacing: "0.04em",
    textTransform: "uppercase" as const,
  };

  return (
    <div>
      {/* Filtre par département */}
      <div
        className="flex flex-wrap gap-2.5 mb-10"
        role="group"
        aria-label="Filtrer les activités par département d'Occitanie"
      >
        <button
          type="button"
          onClick={() => setDepartementActif(null)}
          aria-pressed={departementActif === null}
          className={`${boutonBase} ${
            departementActif === null
              ? "bg-[#D42B2B] text-white border-[#D42B2B]"
              : "bg-white text-[#0A0A0A] border-[#E8E3DC] hover:border-[#D42B2B] hover:text-[#D42B2B]"
          }`}
          style={boutonStyle}
        >
          Toute l'Occitanie
        </button>
        {departements.map((dep) => (
          <button
            key={dep}
            type="button"
            onClick={() => setDepartementActif(dep)}
            aria-pressed={departementActif === dep}
            className={`${boutonBase} ${
              departementActif === dep
                ? "bg-[#D42B2B] text-white border-[#D42B2B]"
                : "bg-white text-[#0A0A0A] border-[#E8E3DC] hover:border-[#D42B2B] hover:text-[#D42B2B]"
            }`}
            style={boutonStyle}
          >
            {dep}
          </button>
        ))}
      </div>

      {/* Résultats */}
      {activitesFiltrees.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {activitesFiltrees.map((activite) => (
            <ActiviteCard key={activite._id} activite={activite} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p
            className="text-[#9B968F]"
            style={{ fontFamily: "var(--font-barlow)", fontSize: "1.1rem" }}
          >
            Aucune activité dans ce département pour le moment. Revenez bientôt !
          </p>
        </div>
      )}
    </div>
  );
}
