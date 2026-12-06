import type { Config } from 'tailwindcss';

const withVar = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './data/**/*.ts'],
  theme: {
    screens: {
      xs: '400px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1440px',
    },
    extend: {
      colors: {
        bg: withVar('bg'),
        surface: withVar('surface'),
        raised: withVar('raised'),
        ink: withVar('ink'),
        muted: withVar('muted'),
        accent: withVar('accent'),
        'on-accent': withVar('on-accent'),
        teal: withVar('teal'),
        line: withVar('line'),
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        intro: ['var(--font-intro)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      maxWidth: {
        page: '78rem',
      },
      keyframes: {
        orbit: { to: { transform: 'rotate(360deg)' } },
        flow: { to: { backgroundPosition: '-24px 0' } },
        flowY: { to: { backgroundPosition: '0 -24px' } },
        blink: { '50%': { opacity: '0.25' } },
      },
      animation: {
        orbit: 'orbit 24s linear infinite',
        flow: 'flow 1.2s linear infinite',
        flowY: 'flowY 1.2s linear infinite',
        blink: 'blink 1.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
