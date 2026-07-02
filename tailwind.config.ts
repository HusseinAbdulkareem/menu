import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: "#F47521",
          amber: "#FBBF24",
          rust: "#B04A00",
          ink: "#1A1C1E",
          tertiary: "#6B7280",
          surface: "#F9FAFB",
          line: "#EFD7CA",
        },
      },
      boxShadow: {
        premium: "0 18px 45px rgba(176, 74, 0, 0.1)",
        glow: "0 20px 60px rgba(244, 117, 33, 0.22)",
      },
      fontFamily: {
        sans: ["Work Sans", "Manrope", "Inter", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
