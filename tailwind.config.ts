import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          green: "#1D6F42",
          DEFAULT: "#1D6F42",
        },
        secondary: {
          blue: "#4A90D9",
          DEFAULT: "#4A90D9",
        },
        accent: {
          gold: "#C5A572",
        },
        text: {
          dark: "#1A202C",
          muted: "#64748B",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        arabic: ["var(--font-noto-arabic)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
