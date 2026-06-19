/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cyber: {
          dark: '#0f0c29',
          purple: '#302b63',
          indigo: '#24243e',
          accent: '#8b5cf6',
          violet: '#6d28d9'
        },
        emerald: {
          teal: '#14b8a6',
          accent: '#0d9488'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
