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
          DEFAULT: '#0056b3', // Professional Blue
          dark: '#003d80',
          light: '#e6f0ff',
        },
        secondary: {
          DEFAULT: '#28a745', // Nature Green
          dark: '#1e7e34',
          light: '#d4edda',
        },
        accent: {
          DEFAULT: '#dc3545', // Red from logo
          dark: '#a71d2a',
        },
        cream: '#FFFDD0',
        glass: 'rgba(255, 255, 255, 0.7)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 10px 30px -10px rgba(0, 0, 0, 0.1)',
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
      },
      backgroundImage: {
        'gradient-dairy': 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        'gradient-glass': 'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.1) 100%)',
      },
      keyframes: {
        'border-beam': {
          '0%, 100%': { transform: 'translateX(-100%)' },
          '50%': { transform: 'translateX(100%)' },
        }
      },
      animation: {
        'border-beam': 'border-beam 3s infinite linear',
      }
    },
  },
  plugins: [],
}
