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
        cyber: {
          dark: "#0b0813",
          darker: "#050308",
          light: "#f8fafc",
          lighter: "#ffffff",
          cyan: "#00f2ff",
          purple: "#b600f8",
          pink: "#ff007f",
          blue: "#0066ff"
        },
        "primary-fixed-dim": "#00dbe7",
        "on-surface": "#e5e2e3",
        "surface": "#131314",
        "primary-container": "#00f2ff",
        "secondary-container": "#b600f8",
        "on-surface-variant": "#b9cacb",
        "primary": "#e1fdff",
        "secondary": "#ebb2ff",
        "background": "#131314"
      },
      fontFamily: {
        sora: ["Sora", "sans-serif"],
        mono: ["Space Mono", "monospace"],
        inter: ["Inter", "sans-serif"]
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' }
        },
        glow: {
          '0%, 100%': { opacity: '0.6', filter: 'drop-shadow(0 0 10px rgba(0, 242, 255, 0.4))' },
          '50%': { opacity: '1', filter: 'drop-shadow(0 0 25px rgba(0, 242, 255, 0.8))' }
        }
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
