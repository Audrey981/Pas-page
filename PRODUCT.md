# Produit — Pas à page

<!-- Premier jet rédigé à partir des dépôts astro-template, brousseacupuncture et Pas-page.
     Ce qui est déduit de la façon de travailler d'Audrey est écrit ; le reste est « À définir ».
     Ce fichier décrit l'activité de Pas à page ET sert de cahier des charges pour refaire pasapage.fr. -->

## Changement de stratégie (décembre 2026)

Pas à page devient une **activité complémentaire** : Audrey aura en parallèle un emploi sans
rapport avec le web. Ce sujet n'apparaît **pas** sur le site. Conséquences pour le site :
- le **simplifier** pour gagner en lisibilité (moins de pages, un message plus direct) ;
- une offre adaptée au temps disponible (à définir : moins d'offres ? délais plus longs ?) ;
- un **Hero dans le style de CJAL et de brousseacupuncture** (règles du GUIDE-DU-CODE d'astro-template).

Méthode : refonte sur une **branche parallèle** du dépôt Pas-page ; le site actuel reste
en ligne et rien n'en est supprimé tant que la nouvelle version n'est pas validée.

## Pas à page en une phrase

À définir. (Proposition : « Audrey crée des sites vitrines rapides, sans cookie ni traceur,
que les artisans et indépendants possèdent vraiment et modifient eux-mêmes. »)

## À qui s'adresse Pas à page

- **Clients principaux** : à définir. Réalisations déjà faites : une entreprise de travaux publics
  (Lollivier TP), un acupuncteur exerçant en France et en Angleterre (Sebastian Brousse).
  Point commun à confirmer : artisans, indépendants et professions libérales, sans compétences
  numériques ni temps à y consacrer.
- **Zone** : à définir (locale ? toute la France à distance ?).
- **Ce qui les freine** : à confirmer avec de vrais échanges clients. Hypothèses : peur des
  abonnements et des frais cachés, peur de dépendre d'un prestataire, mauvaise expérience
  avec un site WordPress ou une agence, ne pas savoir par où commencer.

## À quoi sert pasapage.fr

À définir : l'action attendue (demande de devis ? prise de rendez-vous pour un premier appel ?).

## Comment on saura que ça marche

À définir : nombre de demandes par mois visé, et d'où elles viennent (recherche Google locale,
bouche-à-oreille, réseaux). Mesure possible sans traceur : Search Console + question
« comment m'avez-vous connue ? » au premier appel.

## Positionnement

Ce qui ressort déjà des projets livrés :

- **Le client possède tout** : dépôt GitHub transféré dans son organisation, hébergement et nom
  de domaine à son nom, identifiants dans ses propres secrets. Pas de prison technique.
- **Le client est autonome** : il modifie ses contenus dans Pages CMS (actualités, tarifs,
  calendrier, galerie), et le site se met en ligne seul.
- **Respect des visiteurs** : aucun cookie, aucun traceur, aucune ressource chargée depuis un
  site tiers, vérifié automatiquement avant chaque mise en ligne.
- **Référencement soigné et honnête** : mots-clés choisis page par page, textes propres au client
  (pas de texte générique), conformité aux règles du métier (allégations de santé, par exemple).
- **Site statique et rapide** (Astro), sans WordPress ni extension à mettre à jour.

À définir : ce qu'Audrey ne veut **pas** être, et ce qui la distingue des agences locales et des
offres « site à 29 €/mois ».

## L'offre

- **Prix et ce qui est inclus** : à définir (prix unique ? options ? maintenance ?).
- **Déroulé d'un projet** : à formaliser. Ce qui existe déjà : fiche produit avec le client,
  premier jet des textes à partir de ses documents, `CONTENU-A-VALIDER.md` à cocher ensemble,
  mots-clés par page, préproduction, mise en ligne, transfert du dépôt.
- **Délai** : à définir.
- **Hors offre** : à définir (e-commerce ? applications ? réservation en ligne ?).

## Identité

À définir : nom (« Pas à page » : l'idée d'avancer étape par étape, avec le client ?), couleurs,
polices, logo, ton (tutoiement ou vouvoiement, chaleureux, pédagogique).

## Preuves disponibles

- Réalisations : Lollivier TP, brousseacupuncture.com (bilingue). À compléter.
- Témoignages clients : à demander.
- Chiffres (visites, demandes, positions Google) : à relever dans Search Console quelques mois
  après chaque mise en ligne.

## Principes de Pas à page

À valider ou réécrire avec tes mots :

1. Le client possède son site, ses comptes et son code.
2. Le client repart autonome pour le quotidien.
3. Rien n'espionne ses visiteurs.
4. Chaque texte parle du client, jamais d'un client générique.
5. On avance pas à pas, et chaque étape est validée ensemble.

## Accessibilité et respect des visiteurs

Les mêmes engagements que pour les sites clients : sans cookie ni traceur, sans ressource tierce,
images avec `alt`, HTML sémantique, vérifications `check-externes` et `check-seo` avant mise en ligne.
