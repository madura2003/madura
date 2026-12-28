import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#123D32',
          dark: '#0C2A22',
          light: '#1B5243',
        },
        emerald: {
          DEFAULT: '#16805B',
          hover: '#12694A',
          soft: '#E6F3EE',
        },
        ivory: {
          DEFAULT: '#F8F7F2',
          warm: '#EFECE2',
        },
        charcoal: '#17231F',
        muted: '#4E5E58',
        gold: {
          DEFAULT: '#D6B46A',
          dark: '#B59142',
          soft: '#F5EEDB',
        },
      },
      fontFamily: {
        sinhala: ['var(--font-sinhala)', 'var(--font-sans-en)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sinhala)', 'var(--font-sans-en)', 'system-ui', 'sans-serif'],
        en: ['var(--font-sans-en)', 'var(--font-sinhala)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'var(--font-sinhala)', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 8px 30px -12px rgba(18, 61, 50, 0.12)',
        elevated: '0 20px 50px -18px rgba(12, 42, 34, 0.25)',
      },
    },
  },
  plugins: [],
};

export default config;
