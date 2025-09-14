// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // or your file paths
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3B82F6', // Blue-500
          light: '#93C5FD',   // Blue-300
          dark: '#1D4ED8',    // Blue-700
        },
        accent: {
          DEFAULT: '#10B981', // Emerald-500
          light: '#6EE7B7',   // Emerald-300
          dark: '#047857',    // Emerald-700
        },
        neutral: {
          light: '#F9FAFB',
          mid: '#9CA3AF',
          dark: '#1F2937',
        },
        base: {
          background: '#FFFFFF',
          highlight: '#F0FDF4',
        },
      },
    },
  },
  plugins: [],
}
