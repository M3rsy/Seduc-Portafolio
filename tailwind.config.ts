import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
      },
      colors: {
        navy: {
          50: "#eef2f9",
          100: "#d5dff1",
          700: "#1a3a7a",
          800: "#142d60",
          900: "#0e1f45",
          950: "#090e23",
        },
      },
    },
  },
  plugins: [],
};

export default config;
