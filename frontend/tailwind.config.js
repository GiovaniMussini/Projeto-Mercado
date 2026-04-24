/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#14b8a6",
        secondary: "#1e293b",
        danger: "#ef4444",
        success: "#22c55e",
      }
    },
  },
  plugins: [],
}
