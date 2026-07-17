/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#050507',
          900: '#0a0a0f',
          800: '#101018',
          700: '#16161f',
          600: '#1e1e2a',
        },
        orbit: {
          // primary neon accent
          400: '#8b7bff',
          500: '#6c5ce7',
          600: '#5a4bd6',
        },
        glow: {
          // secondary accent (cyan / lime energy)
          cyan: '#4de3ff',
          lime: '#c6ff5e',
        },
        fog: {
          100: '#f4f4f8',
          300: '#c7c7d1',
          400: '#9a9aa8',
          500: '#6f6f80',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.045em',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        floaty: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        spinSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
      },
      animation: {
        marquee: 'marquee var(--marquee-duration,32s) linear infinite',
        floaty: 'floaty 6s ease-in-out infinite',
        spinSlow: 'spinSlow 24s linear infinite',
        shimmer: 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
}
