/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        porcelain: {
          50: '#FFFFFF',
          100: '#F6F7F9',
          200: '#EBEEF2',
          300: '#DCE1E8',
        },
        carbon: {
          950: '#090B10',
          900: '#0F131B',
          800: '#171D28',
          700: '#252E3E',
        },
        solar: {
          300: '#FCD34D',
          400: '#F59E0B',
          500: '#D97706',
          600: '#B45309',
        },
        aqua: {
          300: '#5EEAD4',
          400: '#2DD4BF',
          500: '#14B8A6',
          700: '#0F5C58',
          900: '#062026',
          950: '#031317',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Sora"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
