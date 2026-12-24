// src/config/site.ts
// ─────────────────────────────────────────────────────────────
// Fichier unique à personnaliser pour chaque nouveau projet.
// Toutes les valeurs « À COMPLÉTER » doivent être remplacées.
// ─────────────────────────────────────────────────────────────

/** Hébergeurs déjà utilisés : choisir dans `hebergeur` plus bas.
 *  Vérifier les coordonnées sur le site de l'hébergeur avant mise en ligne. */
export const hebergeurs = {
  githubPages: {
    nom: "GitHub, Inc.",
    adresse: "88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis",
    site: "https://pages.github.com",
  },
  ovh: {
    nom: "OVH SAS",
    adresse: "2 rue Kellermann, 59100 Roubaix, France",
    site: "https://www.ovhcloud.com",
  },
  amen: {
    nom: "À COMPLÉTER (raison sociale d'Amen)",
    adresse: "À COMPLÉTER (voir les mentions légales d'amen.fr)",
    site: "https://www.amen.fr",
  },
} as const;

export type LienNavigation = {
  label: string;
  href: string;
  court?: string;
  accent?: boolean;
  external?: boolean;
  sousMenu?: { label: string; href: string }[];
};

export const siteConfig = {
  // Identité
  name: "Pas à page",
  tagline: "Création de site web et SEO local près de Redon",
  description:
    "Création de site web et SEO local près de Redon : sites vitrines clairs et rapides pour artisans, commerçants et indépendants, accompagnement pas à pas.",
  // Domaine définitif, sans « / » final. Sert aux liens canoniques, au plan du site et au robots.txt.
  url: "https://pasapage.fr",
  defaultOgImage: "/og-image.jpg", // image de partage (1200 × 630), dans public/
  themeColor: "#fef5eb",
  langue: "fr-FR",

  // Coordonnées (laisser une chaîne vide pour masquer un champ)
  telephone: "+33650155498",
  telephoneAffiche: "06 50 15 54 98",
  email: "contact@pasapage.fr",
  facebook: "https://www.facebook.com/Pasapage/",
  instagram: "",
  linkedin: "https://www.linkedin.com/in/audrey-blondel-095696347/",
  // Type schema.org de l'entreprise (LocalBusiness, ProfessionalService, HomeAndConstructionBusiness…)
  typeEntreprise: "ProfessionalService",
  // Fondatrice ou fondateur, relié à la page À propos dans les données structurées
  fondateur: { nom: "Audrey Blondel", page: "a-propos" },
  adresse: {
    rue: "",
    ville: "Massérac",
    codePostal: "44290",
    pays: "FR",
  },
  // Lien vers la fiche Google de l'entreprise (bouton « Partager » de la fiche) :
  // s'ouvre dans un nouvel onglet, rien n'est chargé sur le site
  carteUrl: "https://share.google/uY2YE19ugiBWMAP6t",
  geo: null as null | { latitude: number; longitude: number },
  horaires: {
    jours: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    ouverture: "08:00",
    fermeture: "18:00",
  },
  // Horaires en clair (pied de page) ; chaîne vide pour masquer
  horairesAffiches: "",
  // Zone d'intervention (données structurées des pages de service)
  zoneIntervention: ["Pays de Redon", "Loire-Atlantique", "Ille-et-Vilaine", "Morbihan"],

  // Navigation principale (en-tête, menu mobile, pied de page). Chemins sans le préfixe de base.
  // « court » : intitulé raccourci pour le menu horizontal de l'en-tête (le menu mobile et le pied
  //   de page gardent le label complet). « accent: true » : lien mis en avant (pastille).
  // « Accueil » n'apparaît pas dans le menu de l'en-tête : le logo ramène à l'accueil.
  // « sousMenu » : liens regroupés sous un intitulé (menu déroulant sur ordinateur, liste en retrait
  //   sur mobile, liens à plat dans le pied de page).
  navigation: [
    { label: "Accueil", href: "" },
    { label: "Mes offres", href: "", sousMenu: [
      { label: "Création de site vitrine", href: "creation-site-web-redon" },
      { label: "Audit SEO local", href: "offre-seo-local" },
      { label: "Premiers pas sur les réseaux", href: "offre-premiers-pas" },
      { label: "Infolettre", href: "newsletter-entreprise" },
    ] },
    { label: "Réalisations", href: "realisations" },
    { label: "Blog", href: "blog" },
    { label: "À propos", href: "a-propos" },
    { label: "Contact", href: "contact", accent: true },
  ] as LienNavigation[],

  // Pages légales en plus de mentions légales et confidentialité (pied de page), ex. :
  //   { label: "CGV", href: "cgv" }   (gabarit : src/components/Cgv.astro, exemple : src/pages/cgv.astro)
  pagesLegales: [] as { label: string; href: string }[],

  // Mentions légales
  legal: {
    raisonSociale: "Pas à page",
    formeJuridique: "Entreprise individuelle (EI)",
    siret: "102 649 365 00016",
    tvaIntra: "", // n° de TVA intracommunautaire, si l'entreprise en a un
    adresseSiege: "44290 Massérac",
    directeurPublication: "Audrey Blondel",
    identiteGraphique: "huitquatre", // ex. « Prénom Nom, utilisée avec autorisation »
    identiteGraphiqueUrl: "https://huitquatre.fr", // site du graphiste, facultatif
  },
  hebergeur: hebergeurs.ovh as { nom: string; adresse: string; site: string },

  // Crédits affichés dans le pied de page
  creditsPhotos: null as null | { nom: string; url?: string },
  createur: { nom: "Pas à page", url: "https://pasapage.fr" },
};
