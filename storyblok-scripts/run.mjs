// Outil de la refonte : lit ou enregistre des pages Storyblok via l'API de gestion.
// N'enregistre QUE des brouillons (jamais de publication).
// Le jeton est lu dans la variable STORYBLOK_PERSONAL_TOKEN (secret GitHub), jamais écrit ailleurs.
import fs from 'node:fs'

const TOKEN = process.env.STORYBLOK_PERSONAL_TOKEN
const SPACE = process.env.STORYBLOK_SPACEID
const API = `https://mapi.storyblok.com/v1/spaces/${SPACE}`
if (!TOKEN) { console.error('Secret STORYBLOK_PERSONAL_TOKEN absent'); process.exit(1) }

async function api(path, options = {}) {
  const r = await fetch(API + path, { ...options, headers: { Authorization: TOKEN, 'Content-Type': 'application/json', ...(options.headers || {}) } })
  const text = await r.text()
  if (!r.ok) throw new Error(`${options.method || 'GET'} ${path} → ${r.status} ${text.slice(0, 300)}`)
  return text ? JSON.parse(text) : {}
}

async function storyParSlug(slug) {
  const liste = await api(`/stories?with_slug=${encodeURIComponent(slug)}`)
  if (!liste.stories?.length) throw new Error(`Page introuvable : ${slug}`)
  return (await api(`/stories/${liste.stories[0].id}`)).story
}

const commande = JSON.parse(fs.readFileSync(new URL('./commande.json', import.meta.url)))
fs.mkdirSync('sortie-storyblok', { recursive: true })

if (commande.action === 'lire') {
  try {
    const composants = await api('/components')
    fs.writeFileSync('sortie-storyblok/composants.json', JSON.stringify(composants.components, null, 1))
    console.log(`Composants lus : ${composants.components.length}`)
  } catch (e) { console.log('Composants non lisibles avec ce jeton : ' + e.message) }
  for (const slug of commande.slugs) {
    const story = await storyParSlug(slug)
    fs.writeFileSync(`sortie-storyblok/${slug}.json`, JSON.stringify(story, null, 1))
    console.log(`Lu : ${slug} (id ${story.id}, publiée : ${story.published}, modifications non publiées : ${story.unpublished_changes})`)
  }
} else if (commande.action === 'ecrire') {
  // commande.fichier : JSON { slug, content } préparé dans storyblok-scripts/
  const { slug, content } = JSON.parse(fs.readFileSync(new URL('./' + commande.fichier, import.meta.url)))
  const story = await storyParSlug(slug)
  fs.writeFileSync(`sortie-storyblok/${slug}-avant.json`, JSON.stringify(story, null, 1))
  // Sans « publish » : Storyblok enregistre un brouillon, la version publiée ne change pas
  const res = await api(`/stories/${story.id}`, { method: 'PUT', body: JSON.stringify({ story: { content }, force_update: 1 }) })
  console.log(`Brouillon enregistré : ${slug} (id ${res.story.id}), page en ligne inchangée`)
} else if (commande.action === 'modifier') {
  // commande.modifications : [{ slug, bloc (index dans body), champ, valeur }]
  // Relit le brouillon actuel juste avant : les autres changements faits dans Storyblok sont conservés.
  for (const m of commande.modifications) {
    const story = await storyParSlug(m.slug)
    fs.writeFileSync(`sortie-storyblok/${m.slug}-avant.json`, JSON.stringify(story, null, 1))
    const bloc = story.content.body[m.bloc]
    console.log(`${m.slug} bloc ${m.bloc} (${bloc.component}) : ${m.champ} ${JSON.stringify(bloc[m.champ])} → ${JSON.stringify(m.valeur)}`)
    bloc[m.champ] = m.valeur
    await api(`/stories/${story.id}`, { method: 'PUT', body: JSON.stringify({ story: { content: story.content }, force_update: 1 }) })
    console.log(`Brouillon enregistré : ${m.slug}, page en ligne inchangée`)
  }
} else if (commande.action === 'remplacer') {
  // commande : { slug, remplacements: [[ancien texte, nouveau texte], ...] }
  // Relit le brouillon actuel et remplace des textes exacts ; échoue si un texte est introuvable.
  const story = await storyParSlug(commande.slug)
  fs.writeFileSync(`sortie-storyblok/${commande.slug}-avant.json`, JSON.stringify(story, null, 1))
  let json = JSON.stringify(story.content)
  for (const [ancien, nouveau] of commande.remplacements) {
    const a = JSON.stringify(ancien).slice(1, -1), n = JSON.stringify(nouveau).slice(1, -1)
    if (!json.includes(a)) throw new Error('Texte introuvable : ' + ancien)
    json = json.split(a).join(n)
    console.log(`« ${ancien} » → « ${nouveau} »`)
  }
  await api(`/stories/${story.id}`, { method: 'PUT', body: JSON.stringify({ story: { content: JSON.parse(json) }, force_update: 1 }) })
  console.log(`Brouillon enregistré : ${commande.slug}, page en ligne inchangée`)
} else if (commande.action === 'creer') {
  // Crée une nouvelle page, non publiée (brouillon) : elle n'apparaît pas sur le site en ligne.
  // commande.fichier : JSON { slug, name, content } ; refuse si le slug existe déjà.
  const { slug, name, content } = JSON.parse(fs.readFileSync(new URL('./' + commande.fichier, import.meta.url)))
  const existe = await api(`/stories?with_slug=${encodeURIComponent(slug)}`)
  if (existe.stories?.length) throw new Error(`La page ${slug} existe déjà : utiliser « ecrire »`)
  const res = await api('/stories', { method: 'POST', body: JSON.stringify({ story: { name, slug, content, parent_id: 0 } }) })
  console.log(`Page créée en brouillon : ${slug} (id ${res.story.id}), non publiée`)
} else if (commande.action === 'colorer') {
  // Ajoute la couleur de texte de la charte (#250933) aux textes qui n'ont pas de couleur, sans rien changer d'autre.
  // commande : { slugs: [...], couleur: "#250933" }
  const colorer = (n) => {
    if (Array.isArray(n)) { n.forEach(colorer); return 0 }
    if (!n || typeof n !== 'object') return 0
    if (n.type === 'text') {
      n.marks = n.marks || []
      if (!n.marks.some((m) => m.type === 'textStyle' && m.attrs?.color)) {
        n.marks = n.marks.filter((m) => m.type !== 'textStyle')
        n.marks.unshift({ type: 'textStyle', attrs: { color: commande.couleur } })
        compte++
      }
    }
    Object.values(n).forEach(colorer)
  }
  let compte = 0
  for (const slug of commande.slugs) {
    const story = await storyParSlug(slug)
    fs.writeFileSync(`sortie-storyblok/${slug}-avant.json`, JSON.stringify(story, null, 1))
    compte = 0
    colorer(story.content.body)
    await api(`/stories/${story.id}`, { method: 'PUT', body: JSON.stringify({ story: { content: story.content }, force_update: 1 }) })
    console.log(`${slug} : ${compte} textes passés en ${commande.couleur}, brouillon enregistré`)
  }
} else if (commande.action === 'chercher') {
  // Liste les pages qui contiennent des liens vers les adresses données (aucun contenu exporté, seulement où et combien).
  // commande : { adresses: ["creation-site-web", ...] }
  let page = 1, toutes = []
  while (true) {
    const r = await api(`/stories?per_page=100&page=${page}`)
    toutes = toutes.concat(r.stories.filter((s) => !s.is_folder))
    if (r.stories.length < 100) break
    page++
  }
  const lignes = []
  for (const s of toutes) {
    const story = (await api(`/stories/${s.id}`)).story
    const json = JSON.stringify(story.content)
    for (const adresse of commande.adresses) {
      const re = new RegExp(`"(cached_url|href|url)":"/?${adresse.replace(/[/-]/g, (c) => '\\' + c)}/?(#[^"]*)?"`, 'g')
      const n = (json.match(re) || []).length
      if (n) lignes.push(`${story.full_slug} (${story.published ? 'publiée' : 'non publiée'}) → ${adresse} : ${n} lien(s)`)
    }
  }
  console.log(`${toutes.length} pages examinées`)
  fs.writeFileSync('sortie-storyblok/liens.txt', `Pages examinées : ${toutes.map((s) => s.full_slug).join(', ')}\n\n` + lignes.join('\n') + '\n')
  lignes.forEach((l) => console.log(l))
} else if (commande.action === 'relier') {
  // Fait pointer les liens internes vers les nouvelles pages (brouillons seulement).
  // commande : { slugs: [...pages à corriger], correspondances: { ancien: nouveau } }
  const uuids = {}
  for (const nouveau of new Set(Object.values(commande.correspondances))) uuids[nouveau] = (await storyParSlug(nouveau)).uuid
  const nettoyer = (v) => (v || '').replace(/^\/|\/$/g, '')
  for (const slug of commande.slugs) {
    const story = await storyParSlug(slug)
    fs.writeFileSync(`sortie-storyblok/${slug.replace(/\//g, '_')}-avant.json`, JSON.stringify(story, null, 1))
    let n = 0
    const walk = (o) => {
      if (Array.isArray(o)) return o.forEach(walk)
      if (!o || typeof o !== 'object') return
      const ancien = nettoyer(o.cached_url)
      if (o.fieldtype === 'multilink' && commande.correspondances[ancien]) {
        const nv = commande.correspondances[ancien]; Object.assign(o, { id: uuids[nv], cached_url: nv, url: '', linktype: 'story' }); n++
      }
      if (o.type === 'link' && o.attrs) {
        const h = nettoyer(o.attrs.href)
        if (commande.correspondances[h]) { const nv = commande.correspondances[h]; o.attrs.href = `/${nv}/`; if (o.attrs.linktype === 'story') o.attrs.uuid = uuids[nv]; n++ }
      }
      Object.values(o).forEach(walk)
    }
    walk(story.content)
    await api(`/stories/${story.id}`, { method: 'PUT', body: JSON.stringify({ story: { content: story.content }, force_update: 1 }) })
    console.log(`${slug} : ${n} lien(s) corrigé(s), brouillon enregistré`)
  }
} else if (commande.action === 'exporter') {
  // Lecture seule : toutes les pages (version de l'éditeur, brouillons compris) et toutes les images
  // qu'elles utilisent, pour passer le site sur astro-template. Rien n'est modifié dans Storyblok.
  const stories = []
  for (let page = 1; ; page++) {
    const r = await api(`/stories?per_page=100&page=${page}`)
    stories.push(...r.stories)
    if (r.stories.length < 100) break
  }
  fs.mkdirSync('sortie-storyblok/pages', { recursive: true })
  const urls = new Set()
  for (const s of stories) {
    if (s.is_folder) continue
    const story = (await api(`/stories/${s.id}`)).story
    const json = JSON.stringify(story, null, 1)
    fs.writeFileSync(`sortie-storyblok/pages/${story.full_slug.replace(/\//g, '__')}.json`, json)
    for (const m of json.matchAll(/https:\/\/a\.storyblok\.com\/f\/[^"\s?)]+/g)) urls.add(m[0])
  }
  console.log(`Pages exportées : ${stories.filter(s => !s.is_folder).length}`)
  let ok = 0
  for (const url of urls) {
    const chemin = 'sortie-storyblok/images/' + url.replace('https://a.storyblok.com/f/', '')
    fs.mkdirSync(chemin.replace(/\/[^/]*$/, ''), { recursive: true })
    const r = await fetch(url)
    if (!r.ok) { console.log(`Image non récupérée (${r.status}) : ${url}`); continue }
    fs.writeFileSync(chemin, Buffer.from(await r.arrayBuffer()))
    ok++
  }
  console.log(`Images récupérées : ${ok} / ${urls.size}`)
} else {
  throw new Error('Action inconnue : ' + commande.action)
}
