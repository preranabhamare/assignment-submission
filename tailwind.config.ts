import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        shell: "#07090d",
        panel: "#10131a",
        panelStrong: "#0d1118",
        line: "#202737",
        muted: "#79839a",
        body: "#c7d0e0",
        lime: "#d8ff6e",
        cyan: "#59d8ff",
        ember: "#ff8f5b",
        slateGlow: "#8aa0ff"
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        mono: ["var(--font-mono)"]
      },
      backgroundImage: {
        "panel-mesh":
          "radial-gradient(circle at top left, rgba(89,216,255,0.14), transparent 34%), radial-gradient(circle at top right, rgba(216,255,110,0.12), transparent 28%), linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0))",
        "hero-mesh":
          "radial-gradient(circle at 10% 20%, rgba(89,216,255,0.18), transparent 24%), radial-gradient(circle at 85% 15%, rgba(138,160,255,0.16), transparent 18%), radial-gradient(circle at 70% 90%, rgba(216,255,110,0.08), transparent 24%)",
        grain:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180' viewBox='0 0 180 180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='.16'/%3E%3C/svg%3E\")"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(216,255,110,0.18), 0 24px 80px rgba(6, 10, 18, 0.55)",
        tile: "0 28px 70px rgba(0,0,0,0.38)"
      },
      animation: {
        pulseSoft: "pulseSoft 1.8s ease-in-out infinite"
      },
      keyframes: {
        pulseSoft: {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" }
        }
      }
    }
  },
  plugins: []
};

export default config;
