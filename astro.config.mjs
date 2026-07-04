// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// NOTE: change `site` to your real domain — it's used for canonical URLs,
// the sitemap, robots.txt, and Open Graph tags.
export default defineConfig({
  site: 'https://haru-live2d.example.com',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'ja',
    locales: ['ja', 'en', 'es', 'de', 'tr', 'pt', 'zh'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [sitemap()],
  build: {
    // single-page site → inline all CSS to remove the render-blocking request
    inlineStylesheets: 'always',
  },
  compressHTML: true,
  prefetch: false,
});
