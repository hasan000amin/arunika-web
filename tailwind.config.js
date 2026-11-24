/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './app.vue'
  ],
  theme: {
    extend: {
      colors: {
        // Kertas hangat untuk light mode, tinta pekat untuk dark mode.
        paper: '#FAF6ED',
        parchment: '#F3ECDC',
        ink: '#1C1917',
        coal: '#14110D',
        soot: '#221E18',
        // Emas pelita: aksen utama brand Arunika.
        lamp: {
          50: '#FBF3E2',
          100: '#F6E5C3',
          200: '#EECF95',
          300: '#E3B45F',
          400: '#D9A441',
          500: '#C68F2E',
          600: '#A97624',
          700: '#875D1F',
          800: '#6E4C1D',
          900: '#5B3F1B'
        }
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      letterSpacing: {
        mega: '0.35em'
      }
    }
  },
  plugins: []
}
