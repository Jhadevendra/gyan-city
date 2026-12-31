import type { Config } from 'tailwindcss';

// Colours are CSS variables so light sections and the two themes can remap them (see globals.css).
const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canopy: { 950: v('bg'), 900: v('card'), 800: v('raised') },
        emeraldBrand: { 500: v('brand'), 600: v('brand-hover') },
        alpineTeal: v('accent'),
        himalayaGold: v('gold'),
        mist: { 50: v('heading'), 200: v('text'), 400: v('muted') },
        onbrand: v('on-brand'),
      },
      fontFamily: {
        display: ['"Inter Tight"', 'system-ui', 'sans-serif'],
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"Space Grotesk"', 'ui-monospace', 'monospace'],
        poster: ['"Barlow Condensed"', 'Impact', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
