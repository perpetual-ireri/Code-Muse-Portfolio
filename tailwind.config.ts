import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#08090B",
          secondary: "#101319",
          card: "#141820",
        },
        primary: "#36BDF4",
        cyan: "#25D9E8",
        electric: "#5578FF",
        fg: {
          DEFAULT: "#F8FAFC",
          muted: "#929BA8",
        },
        border: "rgba(255,255,255,0.10)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      animation: {
        "pulse-dot": "pulse-dot 2s ease-in-out infinite",
        "grid-shift": "grid-shift 30s linear infinite",
      },
      keyframes: {
        "pulse-dot": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.6", transform: "scale(1.3)" },
        },
        "grid-shift": {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "24px 24px" },
        },
      },
    },
  },
  plugins: [],
};
export default config;