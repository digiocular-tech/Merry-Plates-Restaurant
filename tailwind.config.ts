import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#1B3A2D',
          50: '#f0f7f3',
          100: '#dcede4',
          200: '#bcdacc',
          300: '#90c0ab',
          400: '#5f9f84',
          500: '#3d8267',
          600: '#2d6752',
          700: '#255342',
          800: '#1B3A2D',
          900: '#132a20',
          950: '#0a1712',
        },
        gold: {
          DEFAULT: '#B8963A',
          50: '#fdf8ec',
          100: '#f9edcb',
          200: '#f3d992',
          300: '#ecc058',
          400: '#e5a930',
          500: '#cf8e1e',
          600: '#B8963A',
          700: '#8a6415',
          800: '#714f15',
          900: '#604215',
          light: '#D4A84A',
          dark: '#9A7E2E',
        },
        cream: {
          DEFAULT: '#FAF5EC',
          dark: '#F0E8D8',
          darker: '#E4D8C4',
        },
        charcoal: {
          DEFAULT: '#1C1714',
          light: '#2E2924',
          mid: '#4A4540',
        },
        sage: {
          DEFAULT: '#7A9E82',
          light: '#A8C4AE',
          dark: '#567A5E',
        },
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
        body: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'hero': 'clamp(3.5rem, 6vw + 1rem, 7.5rem)',
        'display': 'clamp(2.5rem, 4vw + 0.5rem, 5rem)',
        'headline': 'clamp(2rem, 3vw + 0.5rem, 3.5rem)',
        'subhead': 'clamp(1.25rem, 2vw + 0.25rem, 1.75rem)',
      },
      spacing: {
        'section': 'clamp(5rem, 8vw, 10rem)',
        'section-sm': 'clamp(3rem, 5vw, 6rem)',
      },
      letterSpacing: {
        'widest-xl': '0.2em',
        'wide-heading': '0.06em',
      },
      lineHeight: {
        'display': '1.05',
        'relaxed-xl': '1.85',
      },
      borderRadius: {
        'sm': '3px',
        'card': '6px',
      },
      boxShadow: {
        'card': '0 4px 24px rgba(27, 58, 45, 0.08)',
        'card-hover': '0 12px 40px rgba(27, 58, 45, 0.14)',
        'gold': '0 4px 20px rgba(184, 150, 58, 0.25)',
        'elevated': '0 20px 60px rgba(28, 23, 20, 0.12)',
      },
      backgroundImage: {
        'gradient-forest': 'linear-gradient(135deg, #1B3A2D 0%, #2D5042 100%)',
        'gradient-gold': 'linear-gradient(135deg, #B8963A 0%, #D4A84A 100%)',
        'gradient-dark': 'linear-gradient(180deg, rgba(28, 23, 20, 0) 0%, rgba(28, 23, 20, 0.85) 100%)',
        'gradient-hero': 'linear-gradient(105deg, rgba(27, 58, 45, 0.92) 0%, rgba(27, 58, 45, 0.5) 60%, rgba(27, 58, 45, 0.1) 100%)',
      },
      transitionTimingFunction: {
        'luxury': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'reveal': 'cubic-bezier(0.77, 0, 0.175, 1)',
      },
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
        '1000': '1000ms',
      },
      animation: {
        'fade-up': 'fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fadeIn 1s ease forwards',
        'scroll-down': 'scrollDown 2s ease infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scrollDown: {
          '0%, 100%': { transform: 'translateY(0)', opacity: '1' },
          '50%': { transform: 'translateY(6px)', opacity: '0.5' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
