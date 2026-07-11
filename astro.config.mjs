// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Production site URL — used for canonical URLs, sitemap and robots.txt
export default defineConfig({
  site: 'https://elektrischefietshurenheerde.nl',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      // Exclude noindex pages from the XML sitemap.
      filter: (page) => !page.includes("/bedankt"),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
