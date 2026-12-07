import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#161616",
        foreground: "#E8E4D8",
        "near-black": "#161616",
        "paper-warm": "#E8E4D8",
        "graph-line": "#1F2634",
        rust: "#FFF1B5", // Map to Buttermilk
        "glow-teal": "#C1DBE8", // Map to Pastel Blue
        "glow-purple": "#DBC1E8", // Map to Pastel Lavender
        "candy-blue": "#C1DBE8",
        "rust-ember": "#FFF1B5",
        "blue-atoll": "#1F2634",
        "bone": "#E8E4D8",
        // Pastel swatches
        "pastel-blue": "#C1DBE8",
        "buttermilk": "#FFF1B5",
        "pastel-sage": "#D1E8E2",
        "pastel-rose": "#E8C1C5",
        "pastel-lavender": "#DBC1E8",
      },
      fontFamily: {
        sans: ["var(--font-body)", "sans-serif"],
        serif: ["var(--font-accent)", "serif"],
        syne: ["var(--font-display)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
