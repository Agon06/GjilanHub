/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'sans-serif'],
        body: ['"Manrope"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        ink: {
          950: '#0b0f1a',
          900: '#111725',
          800: '#1a2133',
          700: '#2a3347',
        },
        mist: {
          50: '#f6f7fb',
          100: '#eceff6',
          200: '#d7ddea',
        },
        leaf: {
          500: '#2fb67c',
          600: '#249566',
        },
        sun: {
          400: '#f2b14b',
          500: '#ee9b2b',
        },
        sky: {
          400: '#5bb2ff',
          500: '#2f8eff',
        },
      },
      boxShadow: {
        glow: '0 18px 46px -28px rgba(15, 23, 42, 0.34)',
        card: '0 22px 58px -48px rgba(15, 23, 42, 0.32)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        adslide: {
          '0%': { transform: 'translateX(110%)' },
          '100%': { transform: 'translateX(-120%)' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        adslide: 'adslide 20s linear infinite',
        floaty: 'floaty 3.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
