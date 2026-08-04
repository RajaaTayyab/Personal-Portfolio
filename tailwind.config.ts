import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#141210",
        surface: "#1c1917",
        "surface-2": "#221e1a",
        line: "#322c26",
        text: "#eee7dd",
        muted: "#a89e93",
        accent: "#d9825a",
        "accent-2": "#b5814a",
        slate: "#3d5763",
      },
      fontFamily: {
        head: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      backgroundImage: {
        "grad-accent": "linear-gradient(120deg, #d9825a, #b5814a)",
      },
      keyframes: {
        blink: { "50%": { opacity: "0" } },
        pulse2: { "0%,100%": { opacity: "1" }, "50%": { opacity: "0.4" } },
      },
      animation: {
        blink: "blink 1s step-end infinite",
        pulse2: "pulse2 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
