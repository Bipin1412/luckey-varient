/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        plum: {
          900: '#0f070e',
          800: '#1a0b18',
          700: '#2b1027',
          600: '#4a153b',
        },
        gold: {
          light: '#f3e5ab',
          DEFAULT: '#e5b967',
          bright: '#ffd700',
          dark: '#b8860b',
        },
        rose: {
          light: '#f4c2c2',
          DEFAULT: '#e89cae',
        }
      },
      fontFamily: {
        heading: ['Playfair Display', 'serif'],
        subheading: ['Cinzel', 'serif'],
        sans: ['Plus Jakarta Sans', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
