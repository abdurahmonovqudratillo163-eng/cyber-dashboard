/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          green: '#00ff41',
          'green-dim': '#00cc33',
          'green-dark': '#003311',
          'green-glow': '#00ff4133',
          black: '#0a0a0a',
          dark: '#0d1117',
          card: '#0d1f17',
          border: '#00ff4122',
          red: '#ff003c',
          blue: '#00d4ff',
          yellow: '#ffb800',
        }
      },
      fontFamily: {
        mono: ['"Share Tech Mono"', '"Courier New"', 'monospace'],
        display: ['"Orbitron"', 'monospace'],
      },
      animation: {
        'pulse-green': 'pulse-green 2s ease-in-out infinite',
        'scan': 'scan 3s linear infinite',
        'flicker': 'flicker 0.15s infinite linear',
        'blink': 'blink 1s step-end infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'matrix': 'matrix 20s linear infinite',
        'slide-in': 'slideIn 0.5s ease-out',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        'pulse-green': {
          '0%, 100%': { boxShadow: '0 0 5px #00ff41, 0 0 10px #00ff41' },
          '50%': { boxShadow: '0 0 20px #00ff41, 0 0 40px #00ff41, 0 0 80px #00ff41' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        flicker: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.8 },
        },
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        },
        glow: {
          from: { textShadow: '0 0 10px #00ff41, 0 0 20px #00ff41' },
          to: { textShadow: '0 0 20px #00ff41, 0 0 40px #00ff41, 0 0 80px #00ff41' },
        },
        slideIn: {
          from: { opacity: 0, transform: 'translateX(-20px)' },
          to: { opacity: 1, transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'neon': '0 0 5px #00ff41, 0 0 10px #00ff41, 0 0 20px #00ff41',
        'neon-sm': '0 0 3px #00ff41, 0 0 6px #00ff41',
        'neon-red': '0 0 5px #ff003c, 0 0 10px #ff003c',
        'neon-blue': '0 0 5px #00d4ff, 0 0 10px #00d4ff',
        'glass': '0 8px 32px rgba(0, 255, 65, 0.1)',
        'card': '0 0 1px #00ff4133, 0 4px 24px rgba(0,0,0,0.4)',
      },
    },
  },
  plugins: [],
}
