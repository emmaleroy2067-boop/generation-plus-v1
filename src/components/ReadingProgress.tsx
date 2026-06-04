"use client";

import React, { useState, useEffect } from "react";

export function ReadingProgress() {
  const [progression, setProgression] = useState(0);

  useEffect(() => {
    function calculerProgression() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      setProgression(Math.min(100, (scrollTop / docHeight) * 100));
    }

    window.addEventListener("scroll", calculerProgression, { passive: true });
    return () => window.removeEventListener("scroll", calculerProgression);
  }, []);

  return (
    <div
      role="progressbar"
      aria-valuenow={Math.round(progression)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Progression de lecture"
      className="reading-progress-bar"
      style={{ width: `${progression}%` }}
    />
  );
}
