/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#E53E3E', // A fiery red for "Sangar"
        secondary: '#DD6B20', // A warm orange for flavor
        dark: '#1A202C', // Dark charcoal for contrast
        light: '#F7FAFC', // Off-white for backgrounds
        accent: '#ECC94B', // A touch of yellow for vibrancy
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Modern sans-serif
        heading: ['Montserrat', 'sans-serif'], // Bold headings
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.5s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        slideInLeft: {
          '0%': { transform: 'translateX(-100%)', opacity: 0 },
          '100%': { transform: 'translateX(0)', opacity: 1 },
        },
      },
    },
  },
  plugins: [],
}