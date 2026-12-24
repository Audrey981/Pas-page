// Construit un lien interne qui fonctionne avec ou sans préfixe de base
// (ex. « /mon-depot » sur GitHub Pages, « / » chez OVH ou Amen).
// Pas à page garde le « / » final de ses adresses (comme l'ancien site, pour le référencement) :
// « contact » → « /contact/ », « contact#carte » → « /contact/#carte ». Les fichiers (.xml, .webp…)
// restent sans « / ».
export function slashFinal(path: string): string {
  const i = path.search(/[#?]/);
  const chemin = i < 0 ? path : path.slice(0, i);
  const suite = i < 0 ? '' : path.slice(i);
  if (!chemin || chemin.endsWith('/') || /\.[a-z0-9]+$/i.test(chemin)) return path;
  return `${chemin}/${suite}`;
}

export function withBase(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const clean = path.replace(/^\/+/, '');
  if (!clean) return `${base}/`;
  return slashFinal(`${base}/${clean}`);
}

// URL absolue sur le domaine définitif (liens canoniques, Open Graph, JSON-LD).
export function absoluteUrl(siteUrl: string, path = ''): string {
  if (/^https?:\/\//.test(path)) return path;
  const clean = path.replace(/^\/+/, '');
  return clean ? slashFinal(`${siteUrl.replace(/\/+$/, '')}/${clean}`) : siteUrl.replace(/\/+$/, '');
}
