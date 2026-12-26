// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { siteConfig } from './src/config/site.ts';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Images décoratives : Astro écrit « alt » seul au lieu de « alt="" ». C'est équivalent pour
// les navigateurs, mais certains outils d'audit (Screaming Frog…) y voient un alt manquant.
// Après la construction, on réécrit donc « alt » en « alt="" » dans les balises <img>.
const altVideExplicite = {
  name: 'alt-vide-explicite',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const racine = fileURLToPath(dir);
      const fichiers = (await readdir(racine, { recursive: true })).filter((f) => f.endsWith('.html'));
      for (const f of fichiers) {
        const chemin = join(racine, f);
        const html = await readFile(chemin, 'utf8');
        const corrige = html.replace(/<img\b[^>]*>/g, (img) => img.replace(/(\s)alt(?=[\s/>])/, '$1alt=""'));
        if (corrige !== html) await writeFile(chemin, corrige);
      }
    },
  },
};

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
    altVideExplicite,
    sitemap({
      filter: (page) => !exclues.some((p) => new URL(page).pathname.replace(/\/$/, '').endsWith(p)),
    }),
  ],
});
