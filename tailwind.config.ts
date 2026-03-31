import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#e11d48",
        secondary: "#0f172a",
        accent: "#fbbf24",
        cream: "#111827",
        dark: "#e2e8f0",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 40px rgba(0, 0, 0, 0.45)",
        glow: "0 0 40px rgba(251, 191, 36, 0.25)",
      },
    },
  },
  plugins: [],
};
export default config;
