/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-kanit)", "'Kanit'", "sans-serif"],
        kanit: ["var(--font-kanit)", "'Kanit'", "sans-serif"],
      },
      colors: {
        dark: "#0C0C0C",
        silver: "#D7E2EA",
        muted: "#646973",
      },
    },
  },
  plugins: [],
}
