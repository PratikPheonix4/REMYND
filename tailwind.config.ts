/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        offwhite: '#fbfaf7',
        nearblack: '#141414',
        softgrey: '#8b8a87',
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        display: ['var(--font-display)'],
        serif: ['var(--font-serif)'],
      },
      borderRadius: {
        pill: '9999px',
      },
    },
  },
  plugins: [],
}
