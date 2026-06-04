import React from "react";
import { tickerItems } from "@/lib/mock-data";

export function Ticker() {
  // Doubler les items pour le loop infini
  const items = [...tickerItems, ...tickerItems];

  return (
    <div
      className="bg-[#D42B2B] overflow-hidden py-3"
      role="marquee"
      aria-label="Rubriques du magazine"
    >
      <div className="ticker-track">
        {items.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-6 px-6 text-white whitespace-nowrap flex-shrink-0"
            style={{
              fontFamily: "var(--font-bebas)",
              fontSize: "1rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            {item}
            <span className="w-1.5 h-1.5 rounded-full bg-white/50 flex-shrink-0" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
