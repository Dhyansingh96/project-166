/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#162238',
          100: '#0E1726',
          200: '#111D2F',
          300: '#1E2D46',
        },
        sage: {
          50: '#162238',
          100: '#1C2A40',
          200: '#2A3B59',
          300: '#4D6387',
          400: '#6F89B4',
          500: '#5573A3',
          600: '#9BB8E8',
          700: '#C0D2F0',
        },
        terracotta: {
          50: '#24283A',
          100: '#303449',
          200: '#7F684C',
          300: '#B8915D',
          400: '#E3B87A',
          500: '#C99C63',
          600: '#AD7C42',
        },
        charcoal: {
          DEFAULT: '#F2F5FA',
          soft: '#C3CCDB',
        },
        wood: {
          100: '#24324A',
          200: '#E3B87A',
          300: '#C99C63',
        },
      },
      fontFamily: {
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
