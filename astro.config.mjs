// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { courseIndexable } from './src/course/config';
import { coursePath, coursePlayerPath } from './src/course/paths';

const policyPaths = new Set(['/privacy', '/refund', '/terms']);

export default defineConfig({
  site: 'https://shubhamchugh.com',
  // Emit the course as .html files and keep the policy pages as directory indexes.
  build: { format: 'preserve' },
  integrations: [
    react(),
    sitemap({
      filter: page => {
        const path = new URL(page).pathname.replace(/\/$/, '');
        return path !== coursePlayerPath && (courseIndexable || path !== coursePath);
      },
      serialize: item => policyPaths.has(new URL(item.url).pathname)
        ? { ...item, url: item.url + '/' }
        : item,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
