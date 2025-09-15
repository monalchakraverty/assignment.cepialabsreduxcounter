/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class", // <-- important: we toggle the `dark` class on <html>
  theme: {
    extend: {},
  },
  plugins: [],
}
