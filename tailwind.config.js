/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fraunces', 'serif'],
        sans: ['Geist', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', 'monospace'],
      },
      colors: {
        paper: '#f4f1ea',
        paper2: '#ebe6da',
        ink: '#1a1714',
        ink2: '#544c41',
        accent: '#b3431f',
        sage: '#3f5c3a',
      },
      boxShadow: {
        flat: '4px 4px 0 #1a1714',
        flatsm: '2px 2px 0 #1a1714',
      },
    },
  },
  plugins: [],
}
