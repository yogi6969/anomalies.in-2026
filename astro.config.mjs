// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://anomalies.in',
  integrations: [
    tailwind(),
    sitemap({ filter: (page) => !page.includes('/algo-desk/') }),
  ],
  build: {
    format: 'directory',
  },
});
