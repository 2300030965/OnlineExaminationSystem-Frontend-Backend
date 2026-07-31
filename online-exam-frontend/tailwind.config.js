/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f4ff',
          100: '#e0e9ff',
          200: '#c7d5ff',
          300: '#a3b3ff',
          400: '#7c84ff',
          500: '#5a5cff',
          600: '#4a3dff',
          700: '#4530e8',
          800: '#3725c1',
          900: '#2d1f99',
        },
        secondary: {
          50: '#f5f3ff',
          100: '#eae7ff',
          200: '#d8cfff',
          300: '#bfa8ff',
          400: '#a87eff',
          500: '#9854ff',
          600: '#8d37ff',
          700: '#7e1fb9',
          800: '#681a95',
          900: '#581576',
        },
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #4a3dff 0%, #9854ff 100%)',
        'gradient-secondary': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'gradient-light': 'linear-gradient(135deg, #f0f4ff 0%, #f5f3ff 100%)',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(74, 61, 255, 0.3)',
        'glow-lg': '0 0 40px rgba(74, 61, 255, 0.2)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 20px rgba(74, 61, 255, 0.3)' },
          '50%': { opacity: '0.8', boxShadow: '0 0 40px rgba(74, 61, 255, 0.5)' },
        },
      },
    },
  },
  plugins: [],
}
