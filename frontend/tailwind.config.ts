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
        background: "var(--background)",
        foreground: "var(--foreground)",
        deyar: {
          blue: "#1A3C6E",
          gold: "#C8963E",
        },
        charcoal: "#1E1E1E",
        mediumGray: "#6B7280",
        lightGray: "#F3F4F6",
        softBlue: "#EBF0F7",
        status: {
          success: "#16A34A",
          warning: "#F59E0B",
          error: "#DC2626",
          info: "#2563EB",
        },
      },
      fontFamily: {
        en: ['"Inter"', "sans-serif"],
        ar: ['"Noto Kufi Arabic"', "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
