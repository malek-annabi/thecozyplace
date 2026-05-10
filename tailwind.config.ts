import type { Config } from 'tailwindcss'

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#f7f3ef',
        card: '#ffffff',
        accent: '#8f5e29',
        accentDark: '#5b3d23',
        text: '#2b2b2b',
        muted: '#6f6f6f',
      },
      boxShadow: {
        soft: '0 20px 45px rgba(34, 30, 22, 0.12)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
} satisfies Config
