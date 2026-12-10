import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://loixua.tmkstudio.io.vn',
  output: 'static',
  trailingSlash: 'never',
  integrations: [
    react(),
    sitemap({
      // Install links and short saying links are redirects, not content.
      filter: (page) => !page.includes('/404') && !page.includes('/tai-app') && !/\/s\//.test(page),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    build: {
      target: 'esnext',
    },
  },
});
