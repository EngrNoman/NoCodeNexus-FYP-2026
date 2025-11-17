/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  // tailwind.config.js
  theme: {
    extend: {
      colors: {
        primary: '#4b4a48',
        primaryHover: '#353533',
        lightBg: '#FFFFFF',
        borderLight: '#2B2B2B',
      },
    },
  },

  plugins: [],
};