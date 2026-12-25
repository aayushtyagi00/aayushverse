import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#070b12',
          900: '#0b111c',
          800: '#121b2b',
          700: '#1c2840',
        },
        aether: {
          cyan: '#38bdf8',
          blue: '#60a5fa',
          violet: '#a78bfa',
          lime: '#d5f76a',
          gold: '#d4b072',
        },
      },
      fontFamily: {
        sans: ['var(--font-space-grotesk)', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;
