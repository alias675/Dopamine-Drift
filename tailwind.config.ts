import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Impact", "Haettenschweiler", "Arial Narrow", "Arial", "sans-serif"],
        mono: ["Consolas", "monospace"]
      },
      screens: {
        xs: "420px"
      }
    }
  },
  plugins: []
};

export default config;
