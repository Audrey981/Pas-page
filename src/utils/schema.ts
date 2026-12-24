// Données structurées (JSON-LD) communes aux pages de service.
import { siteConfig } from '../config/site.ts';
import { absoluteUrl } from './url.ts';

const racine = absoluteUrl(siteConfig.url);

/** Fil d'Ariane « Accueil › Page » */
export function filAriane(nom: string, chemin: string) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${racine}/${chemin}/#breadcrumb`,
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Accueil", "item": `${racine}/` },
      { "@type": "ListItem", "position": 2, "name": nom, "item": `${racine}/${chemin}/` }
    ]
  };
}

/** Zone d'intervention au format schema.org (communes, pays, départements) */
export const zoneServie = siteConfig.zoneIntervention.map((name) => ({ "@type": "AdministrativeArea", name }));

/** Page de service : le service proposé par l'entreprise, avec son prix de départ (en euros) */
export function service(nom: string, chemin: string, description: string, prix?: number) {
  return {
    "@type": "Service",
    "@id": `${racine}/${chemin}/#service`,
    "name": nom,
    "description": description,
    "url": `${racine}/${chemin}/`,
    "provider": { "@id": `${racine}/#business` },
    "areaServed": zoneServie,
    ...(prix ? {
      "offers": {
        "@type": "Offer",
        "url": `${racine}/${chemin}/`,
        "priceSpecification": { "@type": "PriceSpecification", "price": String(prix), "priceCurrency": "EUR" }
      }
    } : {})
  };
}

/** Questions fréquentes de la page */
export function faqPage(chemin: string, faq: { question: string; reponse: string }[]) {
  return {
    "@type": "FAQPage",
    "@id": `${racine}/${chemin}/#faq`,
    "mainEntity": faq.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": { "@type": "Answer", "text": item.reponse }
    }))
  };
}

/** Convertit des images importées en éléments pour le composant Galerie */
export function pourGalerie(images: { image: ImageMetadata; legende: string }[]) {
  return images.map(({ image, legende }) => ({
    image,
    imageAlt: legende,
    imageWidth: image.width,
    imageHeight: image.height,
    legende
  }));
}
