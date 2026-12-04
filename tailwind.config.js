/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        crimson: {
          950: '#4a0808',
          900: '#6e0e11',
          800: '#8b161a',
          700: '#a61f24',
          600: '#c2292f',
        },
        gold: {
          100: '#fff9eb',
          200: '#f7e5b7',
          300: '#ebd08a',
          400: '#dfb85c',
          500: '#c99b3b',
          600: '#9e741f',
        },
      },
      fontFamily: {
        script: ['"Great Vibes"', 'cursive'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
