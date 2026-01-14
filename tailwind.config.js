/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'texno-yellow': '#ffc124',
        'texno-dark': '#333333',
        'texno-orange': '#f94c30',
      }
    },
  },
  plugins: [],
}
