import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          honey: "#F59E0B",
          coral: "#F43F5E",
          azure: "#0284C7",
          sage: "#10B981",
          cream: "#FFFBEB",
          mint: "#ECFDF5",
          lavender: "#F5F3FF",
        },
      },
      fontFamily: {
        display: ["var(--font-nunito)", "var(--font-outfit)", "system-ui", "sans-serif"],
        heading: ["var(--font-nunito)", "var(--font-outfit)", "system-ui", "sans-serif"],
        body: ["var(--font-quicksand)", "var(--font-nunito)", "system-ui", "sans-serif"],
        fun: ["var(--font-baloo)", "var(--font-fredoka)", "cursive", "sans-serif"],
      },
      borderRadius: {
        "3xl": "1.75rem",
        "4xl": "2.25rem",
      },
      boxShadow: {
        tactile: "0 6px 0 0 rgba(0, 0, 0, 0.08)",
        "tactile-active": "0 2px 0 0 rgba(0, 0, 0, 0.08)",
        card: "0 10px 30px -10px rgba(0, 0, 0, 0.06)",
        glow: "0 0 20px -3px rgba(245, 158, 11, 0.3)",
      },
    },
  },
  plugins: [],
};

export default config;
