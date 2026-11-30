/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#EEF2FF',
          100: '#E0E7FF',
          200: '#C7D2FE',
          300: '#A5B4FC',
          400: '#818CF8',
          500: '#4F46E5', // Royal indigo from Image 1
          600: '#4338CA',
          700: '#3730A3',
          800: '#312E81',
          900: '#1E1B4B',
          purple: '#372AA4', // Exact purple button in Image 1
        },
        primary: {
          DEFAULT: '#372AA4',
          hover: '#2E228F',
          light: '#EEF2FF',
        },
        coral: {
          start: '#FF9E7D',
          end: '#FF6B6B',
        },
        violet: {
          start: '#8E85FF',
          end: '#6355F6',
        },
        surface: {
          light: '#FFFFFF',
          dark: '#141A29',
          cardDark: '#1E2638',
        },
        appBg: {
          light: '#F4F6FA',
          dark: '#0B0F19',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(55, 42, 164, 0.06), 0 2px 6px -1px rgba(0, 0, 0, 0.02)',
        'card': '0 10px 30px -5px rgba(55, 42, 164, 0.08), 0 4px 12px -2px rgba(0, 0, 0, 0.03)',
        'elevated': '0 20px 40px -10px rgba(55, 42, 164, 0.14)',
      }
    },
  },
  plugins: [],
}
