/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4f8',
          100: '#d9e2ec',
          200: '#bcccdc',
          300: '#9fb3c8',
          400: '#829ab1',
          500: '#627d98',
          600: '#486581',
          700: '#334e68',
          800: '#243b53',
          900: '#1B3A5C',
        },
        amber: {
          50: '#fff8ed',
          100: '#fdefd6',
          200: '#fadeb0',
          300: '#f5c97e',
          400: '#efb252',
          500: '#D4943A',
          600: '#b37a2f',
          700: '#8f6227',
          800: '#755024',
          900: '#5e4222',
        },
        cream: {
          50: '#FEFCF8',
          100: '#FDF9F0',
          200: '#FBF3E0',
          300: '#F7EBC9',
          400: '#F1DFAE',
          500: '#FAF7F2',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
