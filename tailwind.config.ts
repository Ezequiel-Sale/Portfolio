import type { Config } from "tailwindcss";

const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "24px",
      screens: {
        xl: "1248px",
      },
    },
    screens: {
      sm: "640px",
      md: "768px",
      lg: "960px",
      xl: "1200px",
    },
    fontFamily: {
      sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      display: ["var(--font-display)", "var(--font-inter)", "sans-serif"],
      mono: ["var(--font-mono)", "ui-monospace", "monospace"],
    },
    extend: {
      colors: {
        // Paleta del rediseño
        primary: "#0A0B0D", // fondo
        surface: "#121418",
        card: "#0F1114",
        chip: "#1A1D22",
        line: {
          DEFAULT: "#1C1F25",
          strong: "#2A2E36",
        },
        ink: "#EDEEF0",
        muted: "#B4B9C2",
        subtle: "#9BA1AB",
        accent: {
          DEFAULT: "#3DDC97",
          hover: "#2FC986",
          ink: "#06120C",
        },
      },
      maxWidth: {
        prose: "560px",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;

export default config;
