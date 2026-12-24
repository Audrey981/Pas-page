// Collections de contenu : les articles du blog sont des fichiers Markdown,
// un dossier par article dans src/content/blog/<adresse-de-l-article>/index.md, avec ses images à côté.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/blog', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: ({ image }) => z.object({
    titre: z.string(),                 // titre affiché (H1)
    titreSeo: z.string(),              // balise <title>, dans l'onglet et sur Google
    description: z.string(),           // description pour Google (150 à 160 caractères)
    resume: z.string(),                // chapeau sous le titre, et texte des cartes du blog
    date: z.coerce.date(),
    auteur: z.string().default('Audrey Blondel'),
    image: image(),                    // visuel principal
    imageAlt: z.string(),
    brouillon: z.boolean().default(false), // true : l'article n'est pas publié
  }),
});

export const collections = { blog };
