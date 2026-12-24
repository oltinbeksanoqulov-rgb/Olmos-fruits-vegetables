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
        primary: {
          DEFAULT: '#075B2A',
          dark: '#05441F',
          light: '#0A7A38',
          subtle: '#E8F5E9'
        },
        accent: {
          DEFAULT: '#35A853',
          dark: '#2A8742',
          light: '#4CD06E'
        },
        aqua: {
          DEFAULT: '#F1F7E5',
          dark: '#E2EED0'
        },
        darkbg: {
          DEFAULT: '#101A14',
          card: '#16241C',
          lighter: '#1F3127',
          border: '#273E30'
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(7, 91, 42, 0.08)',
        'soft-hover': '0 12px 30px -4px rgba(7, 91, 42, 0.16)',
        'dark-soft': '0 4px 20px -2px rgba(0, 0, 0, 0.4)',
        'dark-hover': '0 12px 30px -4px rgba(0, 0, 0, 0.6)',
      }
    },
  },
  plugins: [],
}
