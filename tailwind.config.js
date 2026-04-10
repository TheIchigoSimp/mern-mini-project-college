/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: '#0e0e0e',
        surface: {
          DEFAULT: '#0e0e0e',
          dim: '#0e0e0e',
          bright: '#2c2c2c',
          container: '#1a1919',
          'container-high': '#201f1f',
          'container-highest': '#262626',
          'container-low': '#131313',
          'container-lowest': '#000000',
          variant: '#262626',
        },
        primary: {
          DEFAULT: '#8eff71',
          container: '#2ff801',
          dim: '#2be800',
          on: '#0d6100',
          'on-container': '#0b5800',
        },
        secondary: {
          DEFAULT: '#00e3fd',
          container: '#006875',
          dim: '#00d4ec',
          on: '#004d57',
        },
        tertiary: {
          DEFAULT: '#88f6ff',
          container: '#17eefa',
          dim: '#00deea',
        },
        error: {
          DEFAULT: '#ff7351',
          container: '#b92902',
          dim: '#d53d18',
        },
        outline: {
          DEFAULT: '#777575',
          variant: '#494847',
        },
        on: {
          bg: '#ffffff',
          surface: '#ffffff',
          'surface-variant': '#adaaaa',
        },
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        sm: '2px',
        md: '4px',
      },
      animation: {
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-in-right': 'slideInRight 0.3s ease-out',
      },
      keyframes: {
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 15px rgba(142, 255, 113, 0.1)' },
          '50%': { boxShadow: '0 0 25px rgba(142, 255, 113, 0.3)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
