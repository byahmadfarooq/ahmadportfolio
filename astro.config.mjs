import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://ahmadfarooq.vercel.app',
  output: 'server',
  build: { inlineStylesheets: 'always' },
  adapter: vercel(),
  vite: { plugins: [tailwindcss()] },
  integrations: [sitemap()],
});
