/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#1AB69D', dark: '#0DA588', soft: '#E6F7F1' },
        secondary: { DEFAULT: '#EE4A62', soft: '#FBE9EC' },
        accent: { DEFAULT: '#F5A623', soft: '#FFF8E6' },
        heading: '#181818',
        body: '#6B7385',
        surface: '#F3F6F8',
        violet: { DEFAULT: '#8C6FF0', soft: '#F1EEFB' },
      },
      fontFamily: {
        heading: ['"League Spartan"', 'Spartan', 'sans-serif'],
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        container: '1200px',
      },
    },
  },
  plugins: [],
}
