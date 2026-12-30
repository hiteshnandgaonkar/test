import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#030109',
        navy: '#0a0e27',
        purple: '#6d3bbf',
        electric: '#2d6cff',
        cyan: '#37f4e4',
        gold: '#ffd76a',
        stellar: '#eef2ff',
      },
      fontFamily: {
        display: ['var(--font-orbitron)', 'sans-serif'],
        body: ['var(--font-rajdhani)', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      backgroundImage: {
        'cosmic-glow':
          'radial-gradient(ellipse at 50% -20%, rgba(55,244,228,.10), transparent 60%)',
      },
      keyframes: {
        pulseSoft: { '0%,100%': { opacity: '.5' }, '50%': { opacity: '1' } },
        bob: { '0%,100%': { transform: 'translate(-50%,0)' }, '50%': { transform: 'translate(-50%,10px)' } },
      },
      animation: {
        pulseSoft: 'pulseSoft 3s infinite',
        bob: 'bob 2s infinite',
      },
    },
  },
  plugins: [],
};
export default config;
