/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Noto Sans SC', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#fdf8f6',
          100: '#f9ebe5',
          200: '#f0d5c4',
          300: '#e4b89a',
          400: '#d6936b',
          500: '#c97a4a',
          600: '#b86a40',
          700: '#a85c38',
          800: '#8a4d35',
          900: '#6f4030',
        },
        xhs: {
          red: '#fe2c55',
          pink: '#ff6b9d',
        },
      },
    },
  },
  plugins: [],
}
