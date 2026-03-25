/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Playfair Display'", "Georgia", "serif"],
        body: ["'Plus Jakarta Sans'", "sans-serif"],
      },
      colors: {
        primary: {
          DEFAULT: "#e85d04",
          dark: "#c44b00",
          light: "#fff3ed",
        },
        brand: {
          50:  "#fff3ed",
          100: "#ffe0c3",
          200: "#ffbc85",
          300: "#ff9447",
          400: "#ff7019",
          500: "#e85d04",
          600: "#c44b00",
          700: "#9a3a00",
          800: "#7a2e00",
          900: "#5c2200",
        },
      },
      animation: {
        "fade-up": "fadeUp 0.5s ease both",
        "slide-in": "slideIn 0.4s ease both",
        "pulse-slow": "pulse 3s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideIn: {
          "0%":   { opacity: "0", transform: "translateX(-16px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
    },
  },
  plugins: [],
};
