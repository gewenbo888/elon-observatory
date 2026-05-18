import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#05060a",
          panel: "#0a0d14",
          panel2: "#0e131c",
          line: "#1a2231",
        },
        ink: {
          DEFAULT: "#e6ecf3",
          dim: "#aab3c2",
          mute: "#6b7689",
          faint: "#3a4252",
        },
        signal: {
          cyan: "#00e7ff",
          magenta: "#ff2bd6",
          amber: "#ffb020",
          acid: "#7cff7c",
          red: "#ff4d5e",
          violet: "#8a5cff",
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', "ui-sans-serif", "system-ui"],
        sans: ['"IBM Plex Sans"', '"Noto Sans SC"', "ui-sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
        zh: ['"Noto Sans SC"', "ui-sans-serif"],
      },
      boxShadow: {
        glow: "0 0 24px -4px rgba(0,231,255,0.25)",
        glowMag: "0 0 24px -4px rgba(255,43,214,0.25)",
        glowAmb: "0 0 24px -4px rgba(255,176,32,0.25)",
        inset1: "inset 0 0 0 1px rgba(255,255,255,0.04)",
      },
      backgroundImage: {
        grid:
          "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
        scan:
          "repeating-linear-gradient(0deg, rgba(255,255,255,0.02) 0 1px, transparent 1px 3px)",
      },
      animation: {
        sweep: "sweep 8s linear infinite",
        pulse2: "pulse2 2.6s ease-in-out infinite",
        ticker: "ticker 60s linear infinite",
        flicker: "flicker 6s ease-in-out infinite",
      },
      keyframes: {
        sweep: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        pulse2: {
          "0%,100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        ticker: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        flicker: {
          "0%,100%": { opacity: "1" },
          "47%,52%": { opacity: "0.85" },
          "49%": { opacity: "0.55" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
