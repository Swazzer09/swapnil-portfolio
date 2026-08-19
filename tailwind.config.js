/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: "#090A0F",
        darkSurface: "#12151E",
        darkCard: "#181B26",
        darkBorder: "#242938",
        electricBlue: {
          DEFAULT: "#00F0FF",
          500: "#00F0FF",
          600: "#00C2D1",
          900: "rgba(0, 240, 255, 0.15)",
        },
        vibrantOrange: {
          DEFAULT: "#FF6B00",
          500: "#FF6B00",
          600: "#E05D00",
          900: "rgba(255, 107, 0, 0.15)",
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        mono: ['Fira Code', 'JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'glow-blue': '0 0 25px -5px rgba(0, 240, 255, 0.3)',
        'glow-orange': '0 0 25px -5px rgba(255, 107, 0, 0.3)',
        'glow-combined': '0 0 35px -5px rgba(0, 240, 255, 0.2), 0 0 35px 5px rgba(255, 107, 0, 0.15)',
        'card-hover': '0 20px 40px -15px rgba(0, 0, 0, 0.7)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'blue-orange-gradient': 'linear-gradient(135deg, #00F0FF 0%, #FF6B00 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
