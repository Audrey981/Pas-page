# Produit — Pas à page

<!-- Fiche produit de pasapage.fr, et cahier des charges de la refonte (branche « refonte »).
     Le site actuel (branche master) reste en ligne et n'est pas modifié tant que la
     nouvelle version n'est pas validée. Ce qui reste à décider est marqué « À définir ». -->

## Pas à page en une phrase

Audrey crée des sites vitrines sobres et rapides, avec leurs textes et leur référencement,
pour les artisans, indépendants et petites entreprises du Pays de Redon : le client repart
avec tout, sans abonnement ni frais de maintenance.

## Contexte (décembre 2026)

Pas à page devient une **activité complémentaire**, à côté d'un emploi sans rapport avec le web.
Ce sujet n'apparaît pas sur le site. La refonte vise d'abord la **lisibilité** : moins de pages,
moins d'offres, un message plus direct.

## À qui s'adresse Pas à page

- **Clients** : artisans, indépendants et petites entreprises qui ont un vrai savoir-faire,
  mais ni le temps, ni l'envie, ni les compétences pour s'occuper de leur visibilité en ligne.
- **Zone** : Pays de Redon (Redon, Massérac, Guémené-Penfao…), à distance au-delà.
- **Ce qui les freine** : la technique, le jargon, la peur des abonnements et de dépendre
  d'un prestataire, le temps que ça prend.

## À quoi sert pasapage.fr

Être la vitrine en ligne de Pas à page et amener quelques demandes de devis.

- **Action attendue** : demander un devis (formulaire ou e-mail), ou appeler.
- **Objectif** : 1 000 à 2 000 € de chiffre d'affaires par mois, soit environ un site
  ou un à deux audits par mois.
- **Mesure** : demandes reçues (« Comment m'avez-vous trouvée ? ») et Search Console.
  Pas de traceur sur le site.

## Positionnement : ce qui distingue Pas à page

1. **Tout appartient au client** : code, hébergement, nom de domaine, comptes, à son nom.
2. **Un document de livraison clair** qui récapitule tout : accès, outils, comment modifier
   le site, à qui s'adresser.
3. **Pas de frais de maintenance, pas d'abonnement** : un prix, une fois.
4. **Libre de partir** : si le client veut travailler avec un autre prestataire, tout est chez
   lui, Audrey ne garde rien.
5. **Sans cookie, sans traceur, léger et sobre** : pas de bandeau cookies, un site rapide.
6. **Textes et référencement compris** : le client n'a pas à écrire ses pages.

Ce que Pas à page n'est pas : une agence qui vend des abonnements, un constructeur de sites
à la chaîne, un prestataire d'e-commerce.

## L'offre

Aujourd'hui, le site affiche **10 tarifs différents** répartis sur 7 pages. Proposition :
**quatre offres**, chacune avec sa page (une page par recherche que font les clients),
et un aperçu des quatre avec leur prix sur l'accueil. Pas de TVA : prix nets, avec la mention
« TVA non applicable, art. 293 B du CGI ».

| Offre | Prix | Pour qui | Compris |
| :-- | :-- | :-- | :-- |
| **Site vitrine** | à partir de 850 € | Vous n'avez pas de site, ou il ne vous ressemble plus | Site une page sur mesure, textes rédigés, SEO local, mise en ligne à votre nom, document de livraison (fiche Google non comprise : voir Premiers pas) |
| **Audit SEO** | 500 € | Vous avez un site, mais on ne vous trouve pas | Analyse du site et de la fiche Google, mots-clés, plan d'action classé par priorité ; rapport écrit + restitution en visio (1 h environ). Tous les sites ; mise en œuvre sur devis, sites codés seulement (pas WordPress, Wix…) |
| **Infolettre** | 300 € la mise en place, puis 100 € par numéro (sans engagement, commandé à l'unité) | Garder le lien avec vos clients | Modèle aux couleurs du client, liste et formulaire d'inscription, rédaction et envoi (Brevo, compte au nom du client ; une par mois ou par saison) |
| **Premiers pas** | 350 € | Vous n'êtes pas prête pour un site | Fiche Google et page Facebook ou Instagram optimisées, calendrier d'un mois et 4 publications prêtes à poster, une série d'ajustements ; en 30 jours (option « mois supplémentaire » retirée) |

- **Site de plusieurs pages, refonte, mise en œuvre de l'audit : sur devis**, « car tout dépend
  des fonctionnalités, pas du nombre de pages ».
- **Retirées comme offres à part entière** : stratégie digitale (1 200 €), rédaction web,
  suivi SEO mensuel (300 €/mois). La stratégie et la rédaction sont comprises dans le site
  vitrine ; le suivi mensuel contredit « pas d'abonnement ».

**Hors offre** : gros sites e-commerce, sites avec base de données, espaces membres ou comptes
personnels, sites chargés d'animations JavaScript.

## Plan du site

Règle : **une page par recherche que les clients tapent vraiment**. De 15 pages (+ blog)
à 9 pages (+ blog, inscription à l'infolettre, pages légales).

| Page | Contenu | Adresse |
| :-- | :-- | :-- |
| **Accueil** | Hero, aperçu des 4 offres et prix, « Tout vous appartient », réalisations, témoignages, contact | `/` |
| **Site vitrine** | Textes : `contenus/creation-site-web-redon.md` ; hero : photo `cheminmontagne` | `/creation-site-web-redon` (gardée : 185 impressions) |
| **Audit SEO** | L'offre en détail, exemple de plan d'action | `/offre-seo-local` (gardée : 390 impressions, « consultant seo redon ») |
| **Infolettre** | L'offre pour les clients | `/newsletter-entreprise` (nouvelle ; « newsletter entreprise » 110 recherches/mois), lien vers l'article `newsletter-petite-entreprise` |
| **Premiers pas** | L'offre en détail | `/offre-premiers-pas` (gardée) |
| **Réalisations** | CJAL, Natacha, Pauline, Sebastian Brousse, Lollivier TP… | `/realisations` (nouvelle) |
| **À propos** | Audrey, manifeste, parcours, revue de presse | `/a-propos` |
| **Blog** | Les 7 articles, mêmes adresses | `/blog/…` |
| **Contact** | Formulaire, téléphone, e-mail, Massérac | `/contact` |

Pages conservées hors menu : `/inscription-infolettre` (infolettre d'Audrey, active),
mentions légales, politique de confidentialité.

**Redirections 301** (aucun lien ni référencement perdu) :

| Ancienne adresse | Nouvelle adresse |
| :-- | :-- |
| `/creation-site-web` | `/creation-site-web-redon` |
| `/presence-en-ligne-guemene-penfao` (4 impressions) | `/creation-site-web-redon` |
| `/offre-accompagnement-premium` | `/creation-site-web-redon` |
| `/referencement-naturel-seo` (165 impressions, position 17) | `/offre-seo-local` |
| `/strategie-communication-digitale` | `/creation-site-web-redon` |
| `/redaction-web-seo` | `/offre-seo-local` (paragraphe « Rédaction web à Redon ») |
| `/creation-site-web/blog/…` | `/blog/…` |
| ~~toute adresse avec « / » final → sans « / »~~ | **abandonné** : le site garde le « / » final partout (adresses déjà indexées ainsi, canoniques avec « / ») ; Vercel redirige déjà les adresses sans « / » |

**Article phare** : « Les avantages d'un site Internet pour une entreprise » (le plus
performant dans la Search Console) : même adresse, relié clairement à l'offre Site vitrine.

## Ce que dit la Search Console (3 derniers mois, export du 23/12/2026)

39 clics, 2 900 impressions, position moyenne 12. Mobile mieux placé (8,7) qu'ordinateur (13,4).

- **Les clics viennent surtout de ceux qui connaissent déjà Audrey** : « pas à page » (10 clics)
  et « audrey blondel » (6). L'accueil (16 clics) et l'À propos (12 clics) font l'essentiel :
  la page À propos doit rester riche et bien reliée aux offres.
- **« consultant seo redon »** (289 impressions, position 17) et « consultante seo local » (164) :
  portées par `/offre-seo-local` (390 impressions), mieux placée que `/referencement-naturel-seo`
  (165). → `/offre-seo-local` devient la page Audit SEO, l'autre y redirige.
- **Article « avantages d'un site internet »** : 978 impressions, position 9, mais **1 seul clic**
  (0,1 %). Il est en bas de la première page de Google et son titre n'attire pas.
  → **gain rapide** : réécrire son titre et sa méta-description, ajouter un lien vers l'offre Site vitrine.
- **`/creation-site-web-redon`** : 185 impressions, position 14 → à renforcer (titre, textes, liens
  depuis l'accueil et le blog) pour passer en première page.
- **Recherches locales à viser** : « agence seo redon » (84, position 23), « site web freelance redon »,
  « webmaster freelance redon ».
- **Doublons confirmés** : `/redaction-web-seo` et `/redaction-web-seo/` apparaissent séparément.
- Pages sans effet à rediriger : `/creation-site-web` (position 22), `/strategie-communication-digitale`
  (18), `/presence-en-ligne-guemene-penfao` (4 impressions).

## Ce que dit Ubersuggest (projet pasapage.fr, 23/12/2026)

**Positions locales (Google France)** : déjà bonnes, à ne pas perdre avec les redirections.

| Recherche | Position | Page |
| :-- | :-- | :-- |
| référencement naturel redon | 1 (14 en septembre) | `/referencement-naturel-seo` |
| rédaction web redon | 1 | `/redaction-web-seo` |
| création site web redon | 6 | `/creation-site-web-redon` |
| creation site vitrine redon | 6 | `/creation-site-web-redon` |
| consultant seo redon | 6 | `/offre-seo-local` |
| création site internet redon | 7 | `/creation-site-web-redon` |
| developpeur web redon | 49 | `/creation-site-web-redon` |

Ubersuggest donne 0 recherche par mois pour ces requêtes locales : c'est faux (la Search Console
montre 289 impressions pour « consultant seo redon »). Ses volumes servent à comparer, pas à compter.

**Conséquences pour les redirections** :
- La page Audit SEO (`/offre-seo-local`) reprend le contenu de `/referencement-naturel-seo` et
  garde « référencement naturel » et « Redon » dans son titre et son H1, pour conserver la 1re place.
- La page qui reçoit `/redaction-web-seo` garde un paragraphe « Rédaction web » avec « Redon ».
- `developpeur web redon` (49) : ajouter « développeuse web » dans la page Site vitrine.

**Volumes nationaux** (difficulté sur 100) :
- « site vitrine » 1 600/mois (38) et « audit seo » 1 600/mois (46) : trop concurrentiels seuls,
  à viser avec « Redon » dans les titres.
- « newsletter entreprise » 110/mois (16) : accessible ; l'article `newsletter-petite-entreprise`
  peut soutenir la page Infolettre.
- « avantages site internet » 30/mois (13) : petit volume mais facile ; l'article garde sa valeur.

**Autorité** : 22 liens entrants depuis 11 sites, autorité 7/100. Pistes : mention « Site réalisé par
Pas à page » sur les sites clients, annuaires locaux (CCI, commune, office de tourisme), presse locale.

**À nettoyer dans le projet Ubersuggest** : mots-clés anglais sans rapport (« freelance websites »,
« it freelancing websites », « freelance web pages »…) ; ajouter « audit seo redon »,
« agence seo redon », « site web freelance redon ».

## Premier écran (Hero) de l'accueil : validé (brouillon Storyblok, 23/12/2026)

- **Fond** : photo duotone du chemin de halage (`halage-2`), voile violet (`foregroundColorInvert` coché),
  mise en page `center`, 80 % de la hauteur d'écran.
- **H1** : Création de site web et SEO local près de Redon
- **Texte** : « Vous avez un vrai savoir-faire. Mais en ligne, on ne vous trouve pas, ou pire : on ne vous
  reconnaît pas. » / « Ensemble, traçons ce chemin, pas à pas et sans superflu. »
- **Boutons** : « Demander un devis » (accent, vers `/contact`) et « Voir les offres » (neutral outline,
  vers `/creation-site-web-redon` en attendant la section des offres de l'accueil).
- **À reprendre dans la section suivante** : « Je crois qu'Internet peut respecter vos valeurs, refléter ce
  que vous faites vraiment et vous aider à être trouvé par les bonnes personnes. »
- **À publier seulement au moment de la mise en ligne de la refonte.**

## Identité

**La charte graphique actuelle est conservée** : logo, couleurs (violet foncé, vieux rose,
fond crème), polices et motif du logo. La refonte change la structure et la lisibilité,
pas l'identité. Le motif reste disponible en décor (par exemple en fond de section),
mais pas derrière le texte du Hero.

Ton : vouvoiement, chaleureux et simple, sans jargon. Le fil « pas à pas » reste, mais dans
les accroches, pas dans les boutons.

## Preuves disponibles

- Témoignages : CJAL Multiservices (Christophe), Natacha Boxe Thérapie, François (fiche Google),
  et d'autres sur le site actuel.
- Réalisations : CJAL, Natacha, Pauline, brousseacupuncture.com, Lollivier TP.
- Revue de presse (page À propos).
- À relever : chiffres Search Console des clients (visites, positions), avec leur accord.

## Principes du projet

1. Une page, une idée ; une offre, un prix.
2. Les arguments (tout vous appartient, sans abonnement, sans cookie) se voient dès l'accueil.
3. Le prix se dit, en « à partir de », sans avoir à demander.
4. Montrer plutôt que décrire : réalisations et témoignages avant les longs textes.
5. Le site est lui-même la démonstration de ce qu'il vend : léger, sans cookie, sans traceur.

## Constats sur le site actuel (à corriger dans la refonte)

- **Les arguments principaux n'apparaissent nulle part** : aucune page ne parle de propriété,
  de cookies, de traceurs ou d'abonnement.
- Deux pages se disputent la même recherche (« Consultante SEO à Redon » et « Consultante SEO
  local à Redon ») ; « Création de site web codé en Loire-Atlantique (44) » alors que le site
  cible Redon (35).
- Chaque page répond à deux adresses (avec et sans « / » final), et les anciens articles
  `/creation-site-web/blog/…` répondent encore au lieu de rediriger : contenus en double.
- H1 vagues : « Bienvenue sur mon blog ! », « Pas à page » (à propos), « Me contacter ».
- Restes du modèle d'origine : « huitquatre » (pied de page, partage), « L'essentiel »,
  « myCompany » ; image de partage = logo 150 × 150 ; textes alternatifs = adresses de fichiers.
- Images en qualité 100 (environ 15 Mo) ; animations (AOS, Lenis, Preline) et Vercel Analytics.

## Technique

**On améliore le site actuel, on ne le refait pas.** Le travail se fait sur la branche
`refonte`, à partir du code actuel (Astro + Storyblok), sans rien supprimer de `master`.

- **Composants conservés** (dossier `src/storyblok/`) : étapes (`StepsRows`, `StepsCols`,
  `Timeline`), icônes (`FeatureGalleryIcons`), témoignages, FAQ, formulaire, etc.
  Ils sont réutilisés dans les nouvelles pages, et améliorés si besoin.
- **Hero** : adapté aux règles du `GUIDE-DU-CODE.md` d'astro-template (section 8),
  dans le style de CJAL et de brousseacupuncture.
- **Allègement** : images en qualité raisonnable (au lieu de 100), animations réduites
  (AOS, Lenis), Vercel Analytics et Speed Insights retirés.
- **Storyblok** conservé, éditeur en formulaire (sans prévisualisation en ligne ;
  aperçu local avec `npm run dev`).
- **Plus tard** : hébergement OVH (site statique ; Storyblok reste utilisable en mode formulaire,
  le jeton n'est lu que par GitHub au moment de la construction ; plus de prévisualisation en direct :
  reconstruction par « Run workflow » ou chaque nuit, brouillons vus avec `npm run dev`) —, mise en ligne par GitHub Actions (comme CJAL), contrôles
  `check-externes`, `check-seo` et taille du site.

## Au lancement de la refonte

- Publier dans Storyblok : accueil, Site vitrine, Audit SEO, Premiers pas, Infolettre
  (`/newsletter-entreprise`), Réalisations, et les 7 articles dont les liens ont été corrigés
  (bilan-fin-annee, optimiser-fiche-google, newsletter-petite-entreprise,
  communication-digitale-par-ou-commencer-, developper-sa-visibilite-en-ligne-cas-natacha,
  numerique-responsable, avantage-creation-site-web-professionnel).
- Dépublier les anciennes pages redirigées (creation-site-web, presence-en-ligne-guemene-penfao,
  offre-accompagnement-premium, strategie-communication-digitale, referencement-naturel-seo,
  redaction-web-seo), pour qu'elles sortent du plan du site (sitemap).
- Mettre à jour le menu (« Mes services ») avec les 4 offres et Réalisations.
- Fusionner `refonte` dans `master` (les redirections 301 sont dans `vercel.json`).
- Dans la Search Console : renvoyer le sitemap, puis surveiller les pages redirigées.

## À faire à la fin de la refonte

- **Supprimer le jeton personnel Storyblok** (Storyblok → My account → Personal access tokens) et le secret
  GitHub `STORYBLOK_PERSONAL_TOKEN` : il donne accès en écriture à tout le compte Storyblok.
