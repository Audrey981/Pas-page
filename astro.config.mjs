// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { siteConfig } from './src/config/site.ts';

// BASE_PATH : préfixe des URL quand le site n'est pas à la racine du domaine
// (ex. « /mon-depot » pour un site de projet GitHub Pages). Vide chez OVH / Amen.
const base = process.env.BASE_PATH || '/';

// Pages exclues du plan du site
const exclues = ['/404', '/composants'];

export default defineConfig({
  site: siteConfig.url,
  base,
  // Adresses avec « / » final (« /contact/ »), comme sur l'ancien site : on garde les mêmes URL
  // pour ne rien perdre en référencement. Chaque page est un dossier avec un index.html.
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Scripts toujours servis en fichiers .js (jamais intégrés dans le HTML),
  // pour respecter la politique de sécurité « script-src 'self' ».
  vite: { build: { assetsInlineLimit: 0 } },
  integrations: [
    sitemap({
      filter: (page) => !exclues.some((p) => new URL(page).pathname.replace(/\/$/, '').endsWith(p)),
    }),
  ],
});
