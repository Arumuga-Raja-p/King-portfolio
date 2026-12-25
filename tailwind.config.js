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
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"SF Pro Display"',
          '"SF Pro Text"',
          "var(--font-dm-sans)",
          '"Helvetica Neue"',
          "system-ui",
          "sans-serif",
        ],
        kanit: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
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
