/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#14100C',
          900: '#0B0A08',
          800: '#14100C',
          700: '#241C14',
          600: '#3A2E22'
        },
        paper: {
          DEFAULT: '#EFE3C6',
          light: '#F7EEDB',
          aged: '#DFCEAA',
          edge: '#B89968',
          dark: '#C9B183'
        },
        sea: {
          900: '#071A2F',
          800: '#0B2545',
          700: '#134074',
          600: '#1B6CA8',
          400: '#2E8BC0'
        },
        straw: {
          DEFAULT: '#E7B33C',
          light: '#F5D35A',
          dark: '#B8892A'
        },
        crimson: {
          DEFAULT: '#C1121F',
          light: '#E63946',
          dark: '#8D0E17'
        }
      },
      fontFamily: {
        poster: ['"Pirata One"', 'Georgia', 'serif'],
        display: ['Bangers', 'Impact', 'sans-serif'],
        body: ['"IM Fell English"', 'Georgia', 'serif'],
        mono: ['"Special Elite"', '"JetBrains Mono"', 'monospace'],
        jp: ['"Noto Sans JP"', 'sans-serif']
      },
      boxShadow: {
        ink: '4px 4px 0 #14100C',
        'ink-sm': '2px 2px 0 #14100C',
        'ink-lg': '8px 8px 0 #14100C',
        stamp: 'inset 0 0 0 1px #C1121F'
      },
      keyframes: {
        wave: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        },
        'wave-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' }
        },
        'cloud-drift': {
          '0%': { transform: 'translateX(-15vw)' },
          '100%': { transform: 'translateX(115vw)' }
        },
        'ink-float': {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)', opacity: '0.3' },
          '50%': { transform: 'translateY(-26px) rotate(14deg)', opacity: '0.65' }
        },
        'stamp-in': {
          '0%': { transform: 'scale(1.7) rotate(-14deg)', opacity: '0' },
          '65%': { transform: 'scale(0.95) rotate(-5deg)', opacity: '1' },
          '100%': { transform: 'scale(1) rotate(-6deg)', opacity: '1' }
        },
        needle: {
          '0%, 100%': { transform: 'rotate(-9deg)' },
          '50%': { transform: 'rotate(9deg)' }
        },
        sway: {
          '0%, 100%': { transform: 'rotate(-2.5deg)' },
          '50%': { transform: 'rotate(2.5deg)' }
        },
        'gull-glide': {
          '0%': { transform: 'translateX(0) translateY(0)' },
          '50%': { transform: 'translateX(14px) translateY(-6px)' },
          '100%': { transform: 'translateX(0) translateY(0)' }
        }
      },
      animation: {
        'wave-slow': 'wave 26s linear infinite',
        'wave-mid': 'wave-reverse 18s linear infinite',
        'wave-fast': 'wave 12s linear infinite',
        cloud: 'cloud-drift 90s linear infinite',
        'ink-float': 'ink-float 8s ease-in-out infinite',
        'stamp-in': 'stamp-in 0.4s ease-out both',
        needle: 'needle 4.5s ease-in-out infinite',
        sway: 'sway 7s ease-in-out infinite',
        gull: 'gull-glide 9s ease-in-out infinite'
      }
    }
  },
  plugins: []
};
