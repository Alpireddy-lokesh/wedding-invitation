import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: '#FAF7F0',
          light: '#FEFDF8',
          dark: '#F2EBDD',
        },
        champagne: {
          DEFAULT: '#F2EBDD',
          light: '#F7F1E5',
          dark: '#E8DFD0',
        },
        gold: {
          DEFAULT: '#C5A46D',
          light: '#D4B889',
          dark: '#B08F55',
          muted: '#E8DCC8',
        },
        maroon: {
          DEFAULT: '#7B2937',
          light: '#943644',
          dark: '#5A1E28',
        },
        brown: {
          DEFAULT: '#3E302B',
          light: '#54423B',
          dark: '#2A201C',
        },
        beige: {
          DEFAULT: '#E8DFD0',
          light: '#F0E9DC',
          dark: '#D8CFC0',
        },
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'slide-down': 'slideDown 0.8s ease-out forwards',
        'scale-in': 'scaleIn 0.6s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'diya-flicker': 'diyaFlicker 2s ease-in-out infinite',
        'petal-float': 'petalFloat 8s ease-in-out infinite',
        'countdown-tick': 'countdownTick 1s ease-in-out',
        'envelope-open': 'envelopeOpen 1.2s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        diyaFlicker: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.7', transform: 'scale(1.05)' },
        },
        petalFloat: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)', opacity: '0.6' },
          '25%': { transform: 'translateY(-20px) rotate(5deg)', opacity: '1' },
          '50%': { transform: 'translateY(-10px) rotate(-3deg)', opacity: '0.8' },
          '75%': { transform: 'translateY(-30px) rotate(2deg)', opacity: '0.9' },
        },
        countdownTick: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)' },
        },
        envelopeOpen: {
          '0%': { transform: 'rotateX(0deg)', transformOrigin: 'bottom center' },
          '100%': { transform: 'rotateX(-180deg)', transformOrigin: 'bottom center' },
        },
      },
    },
  },
  plugins: [],
}
export default config