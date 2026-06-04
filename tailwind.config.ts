import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palette principale
        rouge: "#D42B2B",
        noir: "#0A0A0A",
        "blanc-chaud": "#F8F5EF",
        beige: "#F2EBE0",
        // Couleurs rubriques
        sante: "#6B8F71",
        argent: "#C8A45A",
        voyages: "#2B5CE6",
        loisirs: "#7B68EE",
        famille: "#E07850",
        numerique: "#2BBFB8",
        "bien-etre": "#C87890",
        blog: "#D42B2B",
      },
      fontFamily: {
        playfair: ["var(--font-playfair)", "Georgia", "serif"],
        bebas: ["var(--font-bebas)", "Impact", "sans-serif"],
        barlow: ["var(--font-barlow)", "Arial Condensed", "sans-serif"],
      },
      fontSize: {
        // Echelle typographique — base 4px
        "display-xl": ["clamp(3rem, 6vw, 5rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2.5rem, 4.5vw, 4rem)", { lineHeight: "1.08", letterSpacing: "-0.02em" }],
        "display-md": ["clamp(2rem, 3.5vw, 3rem)", { lineHeight: "1.1", letterSpacing: "-0.01em" }],
        "heading-xl": ["clamp(1.75rem, 3vw, 2.5rem)", { lineHeight: "1.15" }],
        "heading-lg": ["clamp(1.5rem, 2.5vw, 2rem)", { lineHeight: "1.2" }],
        "heading-md": ["clamp(1.25rem, 2vw, 1.5rem)", { lineHeight: "1.25" }],
        "heading-sm": ["1.125rem", { lineHeight: "1.35" }],
        "body-lg": ["1.125rem", { lineHeight: "1.75" }],
        "body-md": ["1rem", { lineHeight: "1.7" }],
        "body-sm": ["0.9375rem", { lineHeight: "1.65" }],
        caption: ["0.8125rem", { lineHeight: "1.5", letterSpacing: "0.04em" }],
        overline: ["0.75rem", { lineHeight: "1.4", letterSpacing: "0.12em" }],
      },
      spacing: {
        // Spacing scale base 4px
        1: "0.25rem",
        2: "0.5rem",
        3: "0.75rem",
        4: "1rem",
        5: "1.25rem",
        6: "1.5rem",
        7: "1.75rem",
        8: "2rem",
        10: "2.5rem",
        12: "3rem",
        14: "3.5rem",
        16: "4rem",
        20: "5rem",
        24: "6rem",
        28: "7rem",
        32: "8rem",
        40: "10rem",
        48: "12rem",
        56: "14rem",
        64: "16rem",
      },
      screens: {
        // Breakpoints
        mobile: "375px",
        sm: "640px",
        tablet: "768px",
        md: "768px",
        lg: "1024px",
        desktop: "1280px",
        xl: "1280px",
        wide: "1440px",
        "2xl": "1536px",
      },
      maxWidth: {
        "content": "1280px",
        "article": "760px",
        "wide": "1440px",
      },
      boxShadow: {
        card: "0 2px 12px rgba(10, 10, 10, 0.08)",
        "card-hover": "0 8px 32px rgba(10, 10, 10, 0.14)",
        editorial: "0 4px 24px rgba(10, 10, 10, 0.12)",
      },
      transitionDuration: {
        250: "250ms",
        350: "350ms",
        450: "450ms",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      },
      animation: {
        "ticker": "ticker 30s linear infinite",
        "fade-up": "fadeUp 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards",
      },
      keyframes: {
        ticker: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
