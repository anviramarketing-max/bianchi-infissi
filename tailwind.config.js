/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#121417',
        steel: '#31566f',
        bronze: '#b08d57',
        tech: '#2f7d68',
        cloud: '#f4f6f7',
      },
      boxShadow: {
        soft: '0 22px 70px rgba(18, 20, 23, 0.12)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
