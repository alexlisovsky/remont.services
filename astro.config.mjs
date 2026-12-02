import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';

// Редиректи зі старих плоских URL статей (/porady/{id}/ → /porady/{тема}/{id}/), v0.6.
const tax = JSON.parse(fs.readFileSync('./src/data/taxonomy.json', 'utf8')).categories;
const redirects = {};
for (const f of fs.readdirSync('./src/content/porady')) {
  if (!f.endsWith('.md')) continue;
  const id = f.slice(0, -3);
  const m = fs.readFileSync(`./src/content/porady/${f}`, 'utf8').match(/^category:\s*"?([\w-]+)"?/m);
  if (m && tax[m[1]]) redirects[`/porady/${id}/`] = `/porady/${tax[m[1]].slug}/${id}/`;
}
const moved = new Set([...Object.keys(redirects), '/remont-vzuttia-ta-remeniv/', '/remont-smartfoniv/']);

export default defineConfig({
  site: 'https://remont.services',
  trailingSlash: 'always',
  redirects,
  integrations: [sitemap({ filter: (page) => !moved.has(new URL(page).pathname) })],
});
