/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#fbf7ef', paper: '#fffdf8', ink: '#282622',
        spice: '#c95f38', 'spice-dark': '#a84727',
        leaf: '#477a54', muted: '#817b70', line: '#eee6d9'
      },
      fontFamily: { sans: ['DM Sans', 'sans-serif'], display: ['Playfair Display', 'serif'] },
      boxShadow: { soft: '0 12px 35px rgba(62, 43, 25, .08)', lift: '0 20px 55px rgba(62, 43, 25, .14)' }
    }
  },
  plugins: []
}
