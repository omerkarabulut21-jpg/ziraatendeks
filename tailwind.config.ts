import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: { brand: { 50: "#effbf3", 100: "#d8f6e2", 500: "#219653", 600: "#168143", 700: "#126839", 900: "#0b3821" } },
      boxShadow: { card: "0 1px 2px rgba(16, 24, 40, .03), 0 8px 24px rgba(16, 24, 40, .05)" }
    }
  },
  plugins: []
} satisfies Config;
