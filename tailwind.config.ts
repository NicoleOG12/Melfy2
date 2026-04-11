import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'mellow-yellow': {
          100: '#FFF9E6',
          200: '#FFF0B3',
          300: '#FFE680',
          400: '#FFDD4D',
          500: '#FFD11A',
          600: '#E6BC00',
          700: '#B38F00',
        },
        'cosy-brown': {
          100: '#F5EEE6',
          200: '#E8D5C0',
          300: '#D9BB95',
          400: '#C9A06A',
          500: '#BA8540',
          600: '#9C6A2D',
          700: '#754F1F',
        },
        'sweet-pink': '#FFB6C1',
        'cream': '#FFFDD0',
      },
      fontFamily: {
        'nunito': ['Nunito', 'sans-serif'],
        'delius': ['Delius', 'cursive'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
        'bounce-slow': 'bounce-slow 2s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'bounce-slow': {
          '0%, 100%': {
            transform: 'translateY(0)',
            animationTimingFunction: 'cubic-bezier(0.8, 0, 1, 1)'
          },
          '50%': {
            transform: 'translateY(-15px)',
            animationTimingFunction: 'cubic-bezier(0, 0, 0.2, 1)'
          },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        }
      }
    },
  },
  plugins: [],
} satisfies Config
