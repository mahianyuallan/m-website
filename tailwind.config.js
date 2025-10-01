/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        mizizi: {
          50: "#fff8f5",
          100: "#ffece4",
          500: "#E34E2D", // adjust to match brand
          600: "#d43c1d",
          700: "#b62f15",
        },
      },
    },
  },
  plugins: [],
};
