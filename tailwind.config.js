/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FAFAF8",
        ink: "#111111",
        muted: "#6E6E6A",
        subtle: "#EAE9E4",
      },
      fontFamily: {
        sans: [
          "Inter",
          "Helvetica Neue",
          "Helvetica",
          "Arial",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        pixel: [
          "Pixelify Sans",
          "monospace",
        ],
      },
    },
  },
  plugins: [
    require('tailwindcss-animate')
  ],
}
