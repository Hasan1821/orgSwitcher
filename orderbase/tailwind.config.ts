import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#FFF5F0",
          100: "#FFE8DC",
          400: "#F0805A",
          500: "#E35F35", // primary OrderBase orange
          600: "#C94A22",
          700: "#A53A19",
        },
        canvas: "#F7F7FB",
        ink: {
          900: "#14151A",
          700: "#3C3E48",
          500: "#6B6D78",
          400: "#9497A3",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 1px 2px rgba(20, 21, 26, 0.04), 0 8px 24px -8px rgba(20, 21, 26, 0.08)",
        cardHover:
          "0 2px 4px rgba(20, 21, 26, 0.06), 0 16px 32px -12px rgba(20, 21, 26, 0.14)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
