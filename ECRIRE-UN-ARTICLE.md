# Écrire un article de blog

Chaque article est un dossier dans `src/content/blog/`. Le nom du dossier devient l'adresse de l'article :
`src/content/blog/mon-article/` sera en ligne à `https://pasapage.fr/blog/mon-article/`.

Dans le dossier :

- `index.md` : le texte de l'article ;
- `images/` : ses images.

Le plus simple : copier le dossier d'un article existant, le renommer, puis remplacer le texte et les images.

## L'en-tête de l'article

Le fichier commence par un bloc entre deux lignes `---` :

```
---
titre: "Le titre affiché en haut de l'article"
titreSeo: "Le titre dans l'onglet et sur Google (60 caractères environ)"
description: "Le texte sous le titre dans Google, entre 120 et 160 caractères."
resume: "Le chapeau, sous le titre, repris aussi sur la carte de la page Blog."
date: "2027-01-15"
auteur: "Audrey Blondel"
image: "./images/mon-visuel.webp"
imageAlt: "Ce que montre le visuel, en quelques mots"
brouillon: false
---
```

Avec `brouillon: true`, l'article n'est pas publié : pratique pour le préparer tranquillement.

## La mise en forme du texte

| Pour obtenir… | J'écris… |
|---|---|
| un intertitre | `## Mon intertitre` (et `### Sous-titre` en dessous) |
| du gras | `**mots en gras**` |
| de l'italique | `*mots en italique*` |
| un lien | `[texte du lien](/offre-seo-local/)` |
| une liste | une ligne par élément, commençant par `- ` |
| une liste numérotée | `1. `, `2. `, `3. ` |
| une image | `![description de l'image](./images/mon-image.webp)` |
| une citation | `> Le texte cité` |
| un nouveau paragraphe | une ligne vide entre deux paragraphes |
| un bouton | `<a href="/contact/" class="bouton-fonce">Échangeons sur votre projet</a>` |

Les liens vers les pages du site finissent par `/` : `/contact/`, `/blog/optimiser-fiche-google/`.

## Publier

Une fois le fichier enregistré sur GitHub (branche principale), le site se reconstruit et l'article
apparaît sur la page Blog, du plus récent au plus ancien.
