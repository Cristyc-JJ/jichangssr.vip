import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://jichangssr.vip',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/go/') && !page.endsWith('.xml'),
    }),
  ],
  build: {
    format: 'directory',
  },
});
