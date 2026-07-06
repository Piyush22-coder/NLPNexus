/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'ink': '#1a1a1a',
        'paper': '#f5f0e8',
        'yellow': '#ffcc00',
        'red': '#e63b2e',
        'blue': '#0055ff',
        'paper-dark': '#1a1a1a',
      },
      fontFamily: {
        'display': ['Space Grotesk', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
        'mono': ['Space Mono', 'monospace'],
      },
      boxShadow: {
        'brutal': '4px 4px 0px #1a1a1a',
        'brutal-sm': '2px 2px 0px #1a1a1a',
        'brutal-lg': '6px 6px 0px #1a1a1a',
        'brutal-yellow': '4px 4px 0px #ffcc00',
        'brutal-red': '4px 4px 0px #e63b2e',
        'brutal-blue': '4px 4px 0px #0055ff',
        'brutal-white': '4px 4px 0px #f5f0e8',
      },
      animation: {
        'slide-in-left': 'slideInLeft 0.3s ease-out',
        'slide-in-right': 'slideInRight 0.3s ease-out',
        'slide-in-up': 'slideInUp 0.3s ease-out',
        'count-up': 'countUp 0.5s ease-out',
        'blink': 'blink 1s step-end infinite',
        'packet-flow': 'packetFlow 2s linear infinite',
      },
      keyframes: {
        slideInLeft: {
          '0%': { transform: 'translateX(-20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideInUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        packetFlow: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(400%)' },
        },
      },
    },
  },
  plugins: [],
};
