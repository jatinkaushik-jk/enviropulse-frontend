/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",],
  theme: {
    extend: {
      animation: {
        loadRight: 'loadRight 2.6s linear infinite',
      },
      keyframes: {
        loadRight: {
          '0%': { width: '0' },
          '20%': { width: '0' },
          '80%': { width: '65%' },
          '100%': { width: '65%' },
        },
      }
    },
  },
  plugins: [],
}

