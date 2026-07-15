/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#003366', // Deep Seafood Navy Blue
          light: '#004080',
          dark: '#002244',
        },
        secondary: {
          DEFAULT: '#2E8B57', // Sea Green
          light: '#3cb371',
          dark: '#1e5e3a',
        },
        accent: {
          DEFAULT: '#FF8C00', // Deep Orange
          light: '#ffa500',
          dark: '#cc7000',
        },
        customGray: {
          DEFAULT: '#F3F4F6', // Light gray background
          dark: '#E5E7EB',
          light: '#F9FAFB'
        }
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      screens: {
        'print': {'raw': 'print'},
      }
    },
  },
  plugins: [],
}
