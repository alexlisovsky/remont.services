import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://remont.services',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
