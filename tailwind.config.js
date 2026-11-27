/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        glow: {
          bg: '#FAF8F5',
          card: '#FFFFFF',
          charcoal: '#1A1816',
          muted: '#5F574F',
          gold: '#C5A880',
          goldDark: '#8C6B43',
          goldLight: '#F5EFE6',
          sage: '#4A6B5D',
          sageLight: '#EDF4F0',
          sand: '#E7DFD5',
          border: '#E8E2D9',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 10px 30px -10px rgba(26, 24, 22, 0.08), 0 4px 12px -4px rgba(197, 168, 128, 0.12)',
        'luxury-hover': '0 20px 40px -12px rgba(26, 24, 22, 0.12), 0 8px 20px -6px rgba(197, 168, 128, 0.2)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.25s ease-out forwards',
        'slide-up': 'slideUp 0.28s ease-out forwards',
      },
    },
  },
  plugins: [],
};
