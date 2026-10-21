/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { crimson: '#B0124A', maroon: '#6B1237', gold: '#C9973A', cream: '#FFF8F3', ink: '#2B1B22', blush: '#FCE8EF' },
    fontFamily: { heading: ['Playfair Display', 'serif'], body: ['Poppins', 'sans-serif'] },
    boxShadow: { soft: '0 12px 35px rgba(70, 20, 40, .09)' },
    animation: { 'soft-pulse': 'softPulse 2s infinite' },
    keyframes: { softPulse: { '0%,100%': { boxShadow: '0 0 0 0 rgba(37, 211, 102, .45)' }, '70%': { boxShadow: '0 0 0 12px rgba(37, 211, 102, 0)' } } }
  } }, plugins: []
};
