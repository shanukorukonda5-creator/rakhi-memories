/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        burgundy: {
          950: '#0F0408',
          900: '#1F060D',
          800: '#2A0812',
          700: '#3D0C1A',
          600: '#4A1224',
          500: '#6B1A34',
        },
        rose: {
          500: '#9E2A4B',
          400: '#C73866',
          300: '#E8A5B8',
          200: '#F4C2C2',
          100: '#FCEBF0',
        },
        gold: {
          500: '#D4AF37',
          400: '#F3E5AB',
          300: '#F7EFD2',
        },
        cream: '#FFFDF9',
        darkBg: '#0F060A',
      },
      fontFamily: {
        serif: ['Playfair Display', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Outfit', 'Inter', 'sans-serif'],
        handwritten: ['Caveat', 'Dancing Script', 'cursive'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2.5s ease-in-out infinite alternate',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 15px rgba(212, 175, 55, 0.4)' },
          '100%': { boxShadow: '0 0 35px rgba(212, 175, 55, 0.8), 0 0 50px rgba(158, 42, 75, 0.6)' },
        }
      }
    },
  },
  plugins: [],
}
