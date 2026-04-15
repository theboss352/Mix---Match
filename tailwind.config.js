/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        luxury: {
          black: "#000000",
          offwhite: "#F5F5F7",
          gold: "#D4AF37",
        },
      },
      fontFamily: {
        display: ["'Cormorant Garamond'", "serif"],
        sans: ["'Manrope'", "system-ui", "sans-serif"],
      },
      boxShadow: {
        luxe: "0 20px 45px -20px rgba(0, 0, 0, 0.4)",
      },
    },
  },
  plugins: [],
};
