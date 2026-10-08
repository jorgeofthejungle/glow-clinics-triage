/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      colors: {
        glow: {
          bg: '#FAF8F5',
          card: '#FFFFFF',
          cardSubtle: '#F6F3EE',
          border: '#E8E2D9',
          borderLight: '#F0ECE4',
          sand: '#E7DFD5',
          gold: '#C5A880',
          goldDark: '#A6875C',
          goldLight: '#F5EFE6',
          charcoal: '#1A1816',
          muted: '#6E675F',
          rose: '#DCAE9E',
          sage: '#4A6B5D',
          sageLight: '#EDF4F0',
        }
      },
      boxShadow: {
        'luxury': '0 10px 30px -10px rgba(28, 25, 23, 0.08), 0 4px 12px -4px rgba(28, 25, 23, 0.04)',
        'luxury-hover': '0 20px 40px -12px rgba(197, 168, 128, 0.25), 0 8px 16px -6px rgba(28, 25, 23, 0.06)',
        'gold-glow': '0 0 25px rgba(197, 168, 128, 0.35)',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out forwards',
        'slide-up': 'slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-subtle': 'pulseSubtle 3s infinite ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.85' },
        }
      }
    },
  },
  plugins: [],
}
