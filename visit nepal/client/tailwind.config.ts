import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        himalaya: { 950: '#0B2438', 900: '#0F2E45' },
        everest: { 700: '#1E4E6B', 600: '#2B6284' },
        sky: { 400: '#8FCBE0', 300: '#AEDCEC' },
        rhododendron: { 600: '#C22B2B', 700: '#9E2222' },
        golden: { 500: '#C99A3C', 400: '#D6B562' },
        forest: { 700: '#2F5233', 600: '#3E6C44' },
        stone: { 400: '#9C9A93', 300: '#B7B5AE' },
        beige: { 100: '#EDE6D6' },
        snow: { 50: '#FAFBF9' },
        charcoal: { 900: '#17181A' },
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body: ['Manrope', 'sans-serif'],
        data: ['"IBM Plex Mono"', 'monospace'],
      },
      fontSize: {
        hero: 'clamp(2.75rem, 8vw, 8.75rem)',
        h1: 'clamp(2rem, 5vw, 4rem)',
        h2: 'clamp(1.5rem, 3.5vw, 2.5rem)',
      },
      backgroundImage: {
        'himalaya-fade': 'linear-gradient(180deg, rgba(11,36,56,0) 0%, #0B2438 100%)',
      },
    },
  },
  plugins: [],
} satisfies Config
