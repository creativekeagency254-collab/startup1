/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1A1A1A",
        accent: "#FFD700",
        background: {
          DEFAULT: "#F5F5F0",
          darker: "#E5E5E0"
        }
      }
    },
  },
  plugins: [],
}
