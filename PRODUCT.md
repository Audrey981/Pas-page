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

## L'offre (proposition de refonte)

Aujourd'hui, le site affiche **10 tarifs différents** répartis sur 7 pages (350, 150, 560, 840,
840, 1 190, 1 200, 3 000 € et 300 €/mois). Proposition : **trois offres**, présentées sur une
seule page, avec le même style de prix (« à partir de »).

| Offre | Prix | Pour qui | Compris |
| :-- | :-- | :-- | :-- |
| **Site vitrine** | à partir de 850 € HT | Vous n'avez pas de site, ou il ne vous ressemble plus | Site une page sur mesure, textes rédigés, SEO local, fiche Google, mise en ligne à votre nom, document de livraison |
| **Audit SEO** | 500 € HT | Vous avez un site, mais on ne vous trouve pas | Analyse du site et de la fiche Google, mots-clés, plan d'action classé par priorité |
| **Premiers pas** | 350 € HT | Vous n'êtes pas prête pour un site | Fiche Google et page Facebook optimisées, un mois de publications prêtes à poster |

- **Besoin de plus ?** Site de plusieurs pages, refonte, rédaction, mise en œuvre de l'audit :
  sur devis. (À définir : afficher un « à partir de » pour le site de plusieurs pages ?
  L'accompagnement premium actuel est à 3 000 € HT.)
- **Retirées comme offres à part entière** : stratégie digitale (1 200 €), rédaction web,
  suivi SEO mensuel (300 €/mois). La stratégie et la rédaction sont comprises dans le site
  vitrine ; le suivi mensuel contredit « pas d'abonnement ».
- **À vérifier** : si Pas à page est en franchise de TVA, écrire « 850 € » et la mention
  « TVA non applicable, art. 293 B du CGI » plutôt que « HT ».

**Hors offre** : gros sites e-commerce, sites avec base de données, espaces membres ou comptes
personnels, sites chargés d'animations JavaScript.

## Plan du site (proposition)

De 15 pages (+ blog) à **6 pages** :

| Nouvelle page | Contenu | Reprend |
| :-- | :-- | :-- |
| **Accueil** | Hero, 3 offres résumées, « Tout vous appartient », réalisations, témoignages, contact | accueil actuel |
| **Offres et tarifs** | Les 3 offres en détail, ce qui est compris, déroulé d'un projet, FAQ | création de site, SEO, rédaction, stratégie, les 3 pages d'offres |
| **Réalisations** | CJAL, Natacha, Pauline, Sebastian Brousse, Lollivier TP… : avant/après, ce qui a été fait, témoignage | nouvelle page (aujourd'hui : captures sur l'accueil, cas Natacha dans le blog) |
| **À propos** | Audrey, le manifeste, le parcours d'enseignante, la revue de presse | à propos actuel |
| **Blog** | Les 7 articles actuels, à garder (référencement) | blog actuel |
| **Contact** | Formulaire, téléphone, e-mail, Massérac | contact actuel (trop pauvre : 384 caractères) |

- **Pages locales** (Redon, Guémené-Penfao) : à garder ou à fusionner selon ce que montre
  la **Search Console** (si elles amènent des visites, les garder).
- **Infolettre** : à garder seulement si elle est active.
- **Chaque ancienne adresse redirige (301) vers la nouvelle page** qui reprend son contenu :
  aucun lien ni référencement perdu.

## Premier écran (Hero) : proposition

Règles du `GUIDE-DU-CODE.md` d'astro-template (section 8).

- **Surtitre** : Pays de Redon
- **H1** : Création de site web et SEO local près de Redon
- **Phrase** : Un site sobre et rapide, livré avec ses textes et son référencement.
  Tout vous appartient, sans abonnement.
- **Boutons** : « Demander un devis » (plein) et « Voir les offres » (contour)
- **Image** : la photo d'Audrey (pas le motif du logo), visible aussi sur mobile
- **Mobile** : bouton téléphone dans l'en-tête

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

- Refonte à partir d'`astro-template` ; **Storyblok** conservé, éditeur en formulaire
  (sans prévisualisation en ligne ; aperçu local avec `npm run dev`).
- Images récupérées et optimisées à la construction ; aucune ressource externe.
- Hébergement **OVH**, mise en ligne par GitHub Actions (comme CJAL) ; reconstruction
  après publication dans Storyblok (manuelle ou chaque nuit).
- Contrôles `check-externes`, `check-seo` et taille du site avant chaque mise en ligne.
