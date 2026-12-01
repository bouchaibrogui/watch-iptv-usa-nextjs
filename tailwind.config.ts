import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Screen-first theme: teal + charcoal, orange #ffa51f accents.
        ink: '#ffffff',
        card: '#ffffff',
        card2: '#e6f4f1',
        brand: { DEFAULT: '#0d9488', light: '#2dd4bf', dark: '#0f766e' },
        teal: { DEFAULT: '#0d9488', light: '#2dd4bf', dark: '#0f766e', pale: '#ccfbf1' },
        charcoal: { DEFAULT: '#1f2937', light: '#374151', deep: '#111827' },
        navy: { DEFAULT: '#1f2937', light: '#374151', deep: '#111827' },
        electric: { DEFAULT: '#0d9488', light: '#2dd4bf', dark: '#0f766e' },
        accent: { DEFAULT: '#ffa51f', dark: '#e8890c' },
      },
      fontFamily: {
        display: ['Sora', 'Manrope', 'system-ui', 'sans-serif'],
        body: ['Manrope', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
