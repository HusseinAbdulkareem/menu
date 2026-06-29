import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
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
        sans: ["var(--font-geist-sans)", "Arial", "sans-serif"],
      },
      backgroundImage: {
        "mesh-light":
          "radial-gradient(circle at 18% 18%, rgba(249,115,22,0.18), transparent 30%), radial-gradient(circle at 86% 10%, rgba(251,191,36,0.22), transparent 28%), radial-gradient(circle at 50% 86%, rgba(16,185,129,0.12), transparent 28%)",
      },
    },
  },
  plugins: [],
};

export default config;
