import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        base: "#0B0F14",
        surface: "#111823",
        surface2: "#161F2B",
        line: "#243040",
        ink: "#E8EDF2",
        muted: "#7C8B9C",
        signal: "#4DD9C0",
        amber: "#F2B84B",
        rose: "#E8695A",
      },
      fontFamily: {
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"],
      },
      backgroundImage: {
        grid: "linear-gradient(#161F2B 1px, transparent 1px), linear-gradient(90deg, #161F2B 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        blink: "blink 1s step-end infinite",
        rise: "rise 0.6s ease-out both",
      },
    },
  },
  plugins: [],
};
export default config;
