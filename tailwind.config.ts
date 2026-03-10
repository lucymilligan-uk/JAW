import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'jaaq-black': '#0D0D0E',
        'jaaq-white': '#E9EEEB',
        'jaaq-red': '#E50F38',
        'jaaq-platinum': '#BABEBF',
        'jaaq-grey': '#838987',
        'jaaq-shadow': '#181514',
      },
      fontFamily: {
        heading: ['var(--font-big-shoulders)', 'sans-serif'],
        body: ['var(--font-urbanist)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
