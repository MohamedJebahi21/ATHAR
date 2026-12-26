/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FDFBF7',
          100: '#F7F2E8',
          200: '#EDE3D0',
          300: '#DECDB0',
          400: '#C9B18A',
        },
        limestone: {
          DEFAULT: '#EAE3D5',
          dark: '#D4C9B4',
        },
        navy: {
          950: '#071422',
          900: '#0B1F33',
          800: '#122C47',
          700: '#1B3D60',
          600: '#27527D',
        },
        med: {
          DEFAULT: '#1663A8',
          light: '#2D82C9',
          bright: '#46A0E0',
          deep: '#0E4478',
          tint: '#E6F1FA',
        },
        terracotta: {
          DEFAULT: '#B85432',
          light: '#D06E4B',
          deep: '#8F3C20',
          tint: '#F8ECE7',
        },
        sand: {
          DEFAULT: '#C99E52',
          light: '#DFBC7C',
          deep: '#9F7835',
          tint: '#FBF5E8',
        },
        olive: {
          DEFAULT: '#4C6444',
          light: '#67825D',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        arabic: ['"Cairo"', '"Tajawal"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        soft: '0 8px 30px -12px rgba(11, 31, 51, 0.12)',
        elevated: '0 18px 50px -18px rgba(11, 31, 51, 0.22)',
        card: '0 2px 12px -4px rgba(11, 31, 51, 0.08)',
      },
    },
  },
  plugins: [],
}
