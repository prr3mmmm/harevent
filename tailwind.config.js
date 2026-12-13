/** @type {import('tailwindcss').Config} */

export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}'
  ],

  theme: {
    extend: {
      colors: {
        crimson: '#801C3D',
        maroon: '#421525',
        gold: '#C6A15B',
        cream: '#FFF9F2',
        ink: '#242124',
        blush: '#F6E6E9',
      },

      fontFamily: {
        heading: ['Playfair Display', 'serif'],
        body: ['Poppins', 'sans-serif'],
      },

      boxShadow: {
        soft: '0 12px 35px rgba(70, 20, 40, 0.09)',
        premium: '0 20px 45px rgba(128, 28, 61, 0.15)',
      },

      animation: {
        'soft-pulse': 'softPulse 2s infinite',
        'fade-in': 'fadeIn 0.8s ease-out',
        'heart-pop': 'heartPop 0.4s ease-in-out',
      },

      keyframes: {
        softPulse: {
          '0%, 100%': {
            boxShadow: '0 0 0 0 rgba(37, 211, 102, 0.45)',
          },
          '70%': {
            boxShadow: '0 0 0 12px rgba(37, 211, 102, 0)',
          },
        },

        fadeIn: {
          '0%': {
            opacity: '0',
            transform: 'translateY(15px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },

        heartPop: {
          '0%, 100%': {
            transform: 'scale(1)',
          },
          '50%': {
            transform: 'scale(1.35)',
          },
        },
      },
    },
  },

  plugins: [],
};