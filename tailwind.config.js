// Import the default colors
const colors = require('tailwindcss/colors');

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    // By defining the 'colors' object directly, we override the defaults.
    colors: {
      // 1. We spread in all the default Tailwind colors first.
      // This solves the 'oklch' error by using the RGB/HEX versions.
      ...colors,
      
      // 2. Then, we add our own custom colors.
      'brand-purple': '#5A0FC8',
      'brand-blue': '#1E90FF',
      'brand-accent': '#FBCB0A',
    },
    extend: {
      // You can still use extend for other things like fonts or spacing.
    },
  },
  plugins: [],
}