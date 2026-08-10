import type { Config } from "tailwindcss";

/**
 * Centralized theme tokens (CSS-var-backed).
 * Runtime values live in globals.css `:root` + `@theme`;
 * keep both files in sync when tweaking the palette.
 */
export const themeTokens = {
  colors: {
    base: "#0B0F0D",
    surface: "#141815",
    accent: "#A6FF2E",
    mint: "#E8FFDA",
    body: "#C9D1CB",
  },
} as const;

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        base: "var(--color-base)",
        surface: "var(--color-surface)",
        accent: "var(--color-accent)",
        mint: "var(--color-mint)",
        body: "var(--color-body)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "Haettenschweiler", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "Segoe UI", "sans-serif"],
      },
    },
  },
};

export default config;
