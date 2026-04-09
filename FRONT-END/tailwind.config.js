/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'feng-black': '#000000',
        'feng-gold': '#D4AF37', // Dourado do site
        'feng-red': '#E60000',  // Vermelho de sotaque
        'feng-dark': '#111111', // Cinza muito escuro para contraste
      },
    },
  },
  plugins: [],
}