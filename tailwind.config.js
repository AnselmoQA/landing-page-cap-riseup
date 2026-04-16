/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,html}", // Adicionamos html e garantimos a varredura total
    "./*.{js,ts,jsx,tsx}", // Adicionamos a raiz também por segurança
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}