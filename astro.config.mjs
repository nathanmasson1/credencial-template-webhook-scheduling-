import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import { readFileSync } from 'node:fs';

function getConfiguredSiteUrl() {
  try {
    const config = JSON.parse(readFileSync(new URL('./src/data/siteConfig.json', import.meta.url), 'utf-8'));
    return (config.url || 'https://www.credencialonline.com.br').replace(/\/$/, '');
  } catch {
    return 'https://www.credencialonline.com.br';
  }
}

export default defineConfig({
  site: getConfiguredSiteUrl(),
  output: 'static',
  adapter: vercel(),
  devToolbar: {
    enabled: false,
  },
  integrations: [
    react(),
    tailwind({ applyBaseStyles: false }),
  ],
  markdown: {
    shikiConfig: {
      theme: 'dracula',
    },
  },
  vite: {
    server: {
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    },
    optimizeDeps: {
      force: true,
      include: ['marked', 'lucide-react'],
    },
  },
});
