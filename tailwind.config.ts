import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        /* Superfície base: branco quente, para o fogo da marca respirar */
        canvas: { DEFAULT: '#fffdf8', soft: '#fff7e8', deep: '#ffeecd' },
        /* Azul-marinho da logo (texto e fundos escuros) */
        graphite: {
          50: '#f6f7fb',
          100: '#ebedf5',
          200: '#d7dbe9',
          300: '#b9c1da',
          400: '#8b96b8',
          500: '#626e94',
          600: '#4a567f',
          700: '#34416f',
          800: '#28376f',
          900: '#1f2f68',
          950: '#16224f',
        },
        /* Laranja das penas */
        gold: {
          50: '#fff5e9',
          100: '#ffe6c7',
          200: '#ffd08c',
          300: '#ffb64a',
          400: '#f79a22',
          500: '#ec7628',
          600: '#bd4a14',
          700: '#9a3a12',
          800: '#7c3013',
          900: '#662a14',
        },
        /* Amarelo da ponta da asa */
        flame: {
          50: '#fffaea',
          100: '#fff1c4',
          200: '#ffe388',
          300: '#ffd04a',
          400: '#fcbf1d',
          500: '#f0a00e',
          600: '#b86a07',
          700: '#93500b',
        },
        /* Vermelho de "Gás" */
        ember: {
          50: '#fff2f1',
          100: '#ffe1df',
          200: '#ffc8c4',
          300: '#ff9d96',
          400: '#f2554c',
          500: '#d0231f',
          600: '#b31b1a',
          700: '#8f1718',
        },
        /* Azul da chama do gás e da água */
        aqua: {
          50: '#eff5ff',
          100: '#dbe8ff',
          200: '#bdd5ff',
          300: '#8fb8ff',
          400: '#5a91f7',
          500: '#2f69dc',
          600: '#2453b8',
          700: '#1f4494',
          800: '#1e3a78',
          900: '#1f2f68',
        },
      },
      fontFamily: {
        sans: ['var(--fonte-texto)', 'system-ui', 'sans-serif'],
        display: ['var(--fonte-titulo)', 'Rockwell', 'Georgia', 'serif'],
      },
      fontSize: {
        '2xs': ['0.6875rem', { lineHeight: '1rem' }],
      },
      spacing: {
        26: '6.5rem',
        18: '4.5rem',
        22: '5.5rem',
        30: '7.5rem',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(16, 18, 22, 0.04), 0 8px 24px -12px rgba(16, 18, 22, 0.14)',
        card: '0 2px 4px rgba(16, 18, 22, 0.03), 0 18px 40px -24px rgba(16, 18, 22, 0.28)',
        lift: '0 4px 8px rgba(16, 18, 22, 0.05), 0 32px 60px -32px rgba(16, 18, 22, 0.42)',
        gold: '0 12px 32px -14px rgba(208, 35, 31, 0.45)',
        inset: 'inset 0 1px 0 rgba(255,255,255,0.08)',
      },
      backgroundImage: {
        'grid-light':
          'linear-gradient(to right, rgba(16,18,22,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,18,22,0.045) 1px, transparent 1px)',
        'gold-line': 'linear-gradient(90deg, transparent, #f79a22, transparent)',
      },
      backgroundSize: {
        grid: '56px 56px',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(14px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '70%': { transform: 'scale(1.6)', opacity: '0' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 3.5s linear infinite',
        'pulse-ring': 'pulse-ring 2.4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
