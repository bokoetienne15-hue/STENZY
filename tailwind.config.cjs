/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Manrope', 'sans-serif'],
      },
      colors: {
        electric: '#315BFF',
        ink: '#101828',
        mist: '#F5F7FB',
      },
      boxShadow: {
        soft: '0 18px 60px rgba(25, 44, 91, 0.10)',
      },
    },
  },
  plugins: [],
}
