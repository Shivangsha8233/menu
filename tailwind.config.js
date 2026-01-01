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
          light: '#fde68a', // amber-200
          DEFAULT: '#fbbf24', // amber-400
          dark: '#b45309', // amber-700
        },
        secondary: {
          light: '#fecaca', // red-200
          DEFAULT: '#ef4444', // red-500
          dark: '#b91c1c', // red-700
        },
        veg: '#22c55e', // green-500
        nonVeg: '#ef4444', // red-500
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
