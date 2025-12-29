/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'sp-red': '#ED1C24',
        'sp-green': '#2E7D32',
      },
      fontFamily: {
        'teko': ['Teko', 'sans-serif'],
        'hind': ['Hind', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

