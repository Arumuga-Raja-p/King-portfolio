/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#10120f",
          950: "#080908",
          900: "#0a0c09",
          800: "#0d0f0c",
          700: "#151711",
        },
        cream: {
          DEFAULT: "#edf0e8",
          50: "#f6f7f2",
          100: "#eef0e9",
          200: "#e3e6de",
          300: "#cdd2c3",
        },
        paper: {
          DEFAULT: "#e3e6de",
          light: "#eef0e9",
          dark: "#cdd2c3",
        },
        lime: {
          DEFAULT: "#b7f34a",
          300: "#c9fb6e",
          400: "#b7f34a",
          500: "#a4e234",
          600: "#8fc22f",
          700: "#6f9a22",
        },
        moss: {
          DEFAULT: "#4f6b2f",
          dark: "#3c5522",
          light: "#718d4d",
        },
      },
      fontFamily: {
        display: ["var(--font-archivo)", "Arial Black", "sans-serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-instrument)", "Georgia", "serif"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        "spin-slow": "spin-slow 40s linear infinite",
        floaty: "floaty 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
}
