/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#f8fafc',
          light: '#ffffff',
          dark: '#0f172a',
          card: '#ffffff',
        },
        secondary: {
          DEFAULT: '#f1f5f9',
          hover: '#e2e8f0',
          light: '#f8fafc',
          dark: '#1e293b',
        },
        accent: {
          DEFAULT: '#2563eb',
          hover: '#1d4ed8',
          light: '#3b82f6',
          glow: 'rgba(37, 99, 235, 0.4)',
        },
        royal: {
          50: '#eff6ff',
          100: '#dbeafe',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        surface: {
          DEFAULT: '#f8fafc',
          dark: '#0f172a',
          card: '#ffffff',
          border: 'rgba(37, 99, 235, 0.2)',
        }
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
        'bounce-subtle': 'bounceSubtle 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(2deg)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', filter: 'drop-shadow(0 0 15px rgba(37, 99, 235, 0.4))' },
          '50%': { opacity: '1', filter: 'drop-shadow(0 0 25px rgba(37, 99, 235, 0.8))' },
        },
        bounceSubtle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        }
      },
      boxShadow: {
        'warm': '0 10px 30px -5px rgba(37, 99, 235, 0.18)',
        'warm-lg': '0 20px 40px -10px rgba(29, 78, 216, 0.25)',
        'glow': '0 0 20px rgba(37, 99, 235, 0.4)',
        'inner-warm': 'inset 0 2px 4px 0 rgba(37, 99, 235, 0.1)',
      }
    },
  },
  plugins: [],
}
