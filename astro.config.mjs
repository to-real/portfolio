// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://portfolio-kappa-sand-11.vercel.app',
  vite: {
    plugins: [tailwindcss()]
  }
});
