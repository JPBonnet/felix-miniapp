/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#1a1a2e',
        card: '#16213e',
        accent: '#0f3460',
        green: {
          500: '#22c55e',
        },
        red: {
          500: '#ef4444',
        },
      },
    },
  },
  plugins: [],
}
