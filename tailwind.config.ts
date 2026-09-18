import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.json",
  ],
  theme: {
    extend: {
      colors: {
        dark: "#050505",
        light: "#f4f4f4",
        gray: "#888888",
        brand: "#f4cd42",
      },
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
        serif: ["Allura", "cursive"],
        display: ["Poppins", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
