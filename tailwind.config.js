/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        flipkart: '#F9E400',
        amazon: '#FF9900',
        bigbasket: '#84C225'
      }
    },
  },
  plugins: [],
}
