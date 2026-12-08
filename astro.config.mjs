// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Dominio di produzione (Cloudflare Pages) — usato per canonical, Open Graph e sitemap.
  site: 'https://db3k-blog.pages.dev',
  trailingSlash: 'always',
  // Niente adapter: build statica + Cloudflare Pages Functions in ./functions
  // (deploy: npx wrangler pages deploy dist --project-name blog-db3k)
  integrations: [
    // Sitemap ufficiale Astro. Esclude solo la pagina 404.
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      exclude: ['blog-db3k/src/utils/media'],
    },
  },
});
