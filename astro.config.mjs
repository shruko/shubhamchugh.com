// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://shubhamchugh.com',
  integrations: [
    react(),
    sitemap({ filter: page => !/\/seo-course\/[^/]+\/lessons\/[^/]+\/play\/?$/.test(new URL(page).pathname) }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
