import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: "#F97316",
          amber: "#FBBF24",
          ink: "#111827",
        },
      },
      boxShadow: {
        premium: "0 24px 70px rgba(17, 24, 39, 0.14)",
        glow: "0 24px 80px rgba(249, 115, 22, 0.28)",
      },
      fontFamily: {
        sans: ["Inter", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
