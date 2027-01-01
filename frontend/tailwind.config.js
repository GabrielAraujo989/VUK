/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        vuk: {
          ink: '#08060d',     // fundo
          surface: '#130e20', // fundo de seção alternada
          brand: '#34235a',   // roxo original da logo
          violet: '#7c3aed',
          hot: '#ff2d78',     // destaque (texto escuro por cima)
          paper: '#f4f1fa',
          mute: '#b3aac9',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Anton', 'Impact', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
