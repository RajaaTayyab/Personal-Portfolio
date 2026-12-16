import type { Config } from "tailwindcss";

// Atlas design tokens. Colours, type and motion live here and in globals.css :root.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        line: "var(--line)",
        text: "var(--text)",
        muted: "var(--muted)",
        accent: "var(--accent)",
        "accent-ink": "var(--accent-ink)",
        "on-accent": "var(--on-accent)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        display: ["var(--t-display)", { lineHeight: "1.02", letterSpacing: "-0.035em" }],
        title: ["var(--t-title)", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        sub: ["var(--t-sub)", { lineHeight: "1.2", letterSpacing: "-0.02em" }],
        lead: ["var(--t-lead)", { lineHeight: "1.55" }],
        body: ["var(--t-body)", { lineHeight: "1.6" }],
        meta: ["var(--t-meta)", { lineHeight: "1.45" }],
      },
      maxWidth: { wrap: "1200px" },
      transitionTimingFunction: { out: "cubic-bezier(0.23, 1, 0.32, 1)" },
    },
  },
  plugins: [],
};
export default config;
