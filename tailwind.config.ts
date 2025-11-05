import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "slate-950": "#05060a",
        "neon-blue": "#5b7cfa",
        "neon-cyan": "#38f0e1",
        "neon-pink": "#ff5f9e",
        "surface-900": "#0b0d12",
        "surface-800": "#141823",
        "surface-700": "#1c2232",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "0.8" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        "scroll-x": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "pulse-glow": "pulse-glow 6s ease-in-out infinite",
        float: "float 8s ease-in-out infinite",
        "scroll-x": "scroll-x 30s linear infinite",
        "spin-slow": "spin 12s linear infinite",
      },
      boxShadow: {
        "glow-sm": "0 0 12px rgba(91, 124, 250, 0.45)",
        "glow-md": "0 0 45px rgba(91, 124, 250, 0.35)",
      },
      dropShadow: {
        "glow": "0 0 16px rgba(56, 240, 225, 0.45)",
      },
      blur: {
        30: "30px",
      },
      fontFamily: {
        sans: ["Inter", "var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
