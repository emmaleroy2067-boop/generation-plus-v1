// Données mock — utilisées quand Sanity n'est pas connecté

export type ArticleMock = {
  _id: string;
  titre: string;
  slug: { current: string };
  rubrique: string;
  datePublication: string;
  dateModification?: string;
  chapeau: string;
  tempsLecture: number;
  enAvant?: boolean;
  imagePrincipale: { url: string; alt: string };
  auteur?: { nomComplet: string; bioCourte?: string };
};

export type ActiviteMock = {
  _id: string;
  nom: string;
  slug: { current: string };
  categorie: string;
  ville: string;
  departement?: string;
  region?: string;
  duree?: string;
  difficulte?: string;
  nombrePlaces?: number;
  description: string;
  prix?: number;
  image: { url: string; alt: string };
};

export const articlesMock: ArticleMock[] = [
  {
    _id: "1",
    titre: "Marcher 30 minutes par jour : les bienfaits prouvés après 55 ans",
    slug: { current: "marcher-30-minutes-bienfaits" },
    rubrique: "sante-vitalite",
    datePublication: "2024-09-15T09:00:00Z",
    dateModification: "2026-01-20T09:00:00Z",
    chapeau: "Une étude de l'Inserm confirme que la marche quotidienne réduit de 35% le risque cardiovasculaire après 55 ans. Nos conseils pratiques.",
    tempsLecture: 6,
    enAvant: true,
    imagePrincipale: {
      url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&q=80",
      alt: "Couple aux cheveux argentés marchant d'un pas vif dans un parc ensoleillé",
    },
    auteur: { nomComplet: "Dr. Marie Fontaine", bioCourte: "Médecin, spécialiste en prévention" },
  },
  {
    _id: "2",
    titre: "Investir en SCPI après 55 ans : la stratégie des experts",
    slug: { current: "investir-scpi-apres-55-ans" },
    rubrique: "argent-patrimoine",
    datePublication: "2023-05-12T08:00:00Z",
    chapeau: "Les SCPI offrent un rendement moyen de 4,5% sans les contraintes de la gestion locative directe. Guide complet pour bien choisir.",
    tempsLecture: 8,
    imagePrincipale: {
      url: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80",
      alt: "Documents financiers et graphiques de rendement posés sur un bureau lumineux",
    },
    auteur: { nomComplet: "Laurent Mercier" },
  },
  {
    _id: "3",
    titre: "Cap sur le Portugal : s'installer au soleil après 55 ans",
    slug: { current: "cap-portugal-soleil-55-ans" },
    rubrique: "voyages-evasion",
    datePublication: "2022-06-10T10:00:00Z",
    dateModification: "2025-03-18T10:00:00Z",
    chapeau: "Lisbonne, Porto ou l'Algarve ? Fiscalité, logement, santé : tout ce qu'il faut savoir pour préparer une nouvelle vie au soleil.",
    tempsLecture: 12,
    imagePrincipale: {
      url: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=1200&q=80",
      alt: "Vue lumineuse sur les toits colorés de Lisbonne et le Tage au coucher de soleil",
    },
    auteur: { nomComplet: "Sophie Arnaud" },
  },
  {
    _id: "4",
    titre: "Apprendre le piano à 65 ans : le témoignage de Claude",
    slug: { current: "apprendre-piano-65-ans-temoignage" },
    rubrique: "loisirs-culture",
    datePublication: "2024-03-08T09:00:00Z",
    chapeau: "Il s'est mis au piano à 65 ans. Deux ans plus tard, Claude se produit lors des concerts de son école de musique à Toulouse. Son secret.",
    tempsLecture: 5,
    imagePrincipale: {
      url: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=1200&q=80",
      alt: "Mains posées sur le clavier d'un piano pendant une leçon de musique",
    },
    auteur: { nomComplet: "Isabelle Dumont" },
  },
  {
    _id: "5",
    titre: "Parler de sa succession à ses enfants : le guide bienveillant",
    slug: { current: "succession-parler-enfants-guide" },
    rubrique: "famille-transmission",
    datePublication: "2023-11-05T11:00:00Z",
    chapeau: "Aborder le sujet de l'héritage en famille évite 80% des conflits. Voici comment engager cette conversation délicate avec sérénité.",
    tempsLecture: 7,
    imagePrincipale: {
      url: "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=1200&q=80",
      alt: "Famille souriante réunie et complice autour d'une grande table conviviale",
    },
    auteur: { nomComplet: "Me. Françoise Lebrun" },
  },
  {
    _id: "6",
    titre: "ChatGPT au quotidien : 10 usages qui changent la vie",
    slug: { current: "chatgpt-quotidien-10-usages" },
    rubrique: "numerique-societe",
    datePublication: "2026-02-03T08:00:00Z",
    chapeau: "De la rédaction de courriers à la recherche d'idées, l'IA générative est devenue un assistant précieux. Tuto pas à pas, sans jargon.",
    tempsLecture: 9,
    imagePrincipale: {
      url: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1200&q=80",
      alt: "Femme aux cheveux gris explorant une intelligence artificielle sur son ordinateur portable",
    },
    auteur: { nomComplet: "Thomas Renard" },
  },
  {
    _id: "7",
    titre: "La méditation pleine conscience : 8 semaines pour transformer votre quotidien",
    slug: { current: "meditation-pleine-conscience-8-semaines" },
    rubrique: "bien-etre-psychologie",
    datePublication: "2025-01-12T09:00:00Z",
    chapeau: "Le programme MBSR, validé scientifiquement, réduit l'anxiété de 40% en 8 semaines. Nos instructeurs certifiés vous guident pas à pas.",
    tempsLecture: 10,
    imagePrincipale: {
      url: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1200&q=80",
      alt: "Femme assise en méditation, les yeux clos, dans un jardin baigné de lumière",
    },
    auteur: { nomComplet: "Dr. Anne Beaumont" },
  },
  {
    _id: "8",
    titre: "Alimentation anti-inflammatoire : le régime méditerranéen revisité",
    slug: { current: "alimentation-anti-inflammatoire-mediterraneen" },
    rubrique: "sante-vitalite",
    datePublication: "2025-04-28T10:00:00Z",
    chapeau: "Huile d'olive, légumineuses, poissons gras : les dernières recherches confirment les bienfaits du régime méditerranéen sur la longévité.",
    tempsLecture: 7,
    imagePrincipale: {
      url: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1200&q=80",
      alt: "Assiette colorée de légumes, d'olives et de poisson grillé du régime méditerranéen",
    },
    auteur: { nomComplet: "Dr. Marie Fontaine" },
  },
];

export const activitesMock: ActiviteMock[] = [
  {
    _id: "a1",
    nom: "Randonnée au Pic Saint-Loup — panorama et garrigue",
    slug: { current: "randonnee-pic-saint-loup" },
    categorie: "sport-bien-etre",
    ville: "Montpellier",
    departement: "Hérault",
    region: "Occitanie",
    duree: "Demi-journée",
    difficulte: "intermediaire",
    nombrePlaces: 15,
    description: "Gravissez le Pic Saint-Loup lors d'une randonnée guidée à travers la garrigue languedocienne. Vue à 360° sur l'Hérault et dégustation d'un vin local au retour.",
    prix: 25,
    image: {
      url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80",
      alt: "Sentier ensoleillé serpentant dans la garrigue vers le Pic Saint-Loup, dans l'Hérault",
    },
  },
  {
    _id: "a2",
    nom: "Atelier aquarelle — Peindre les quais de Sète",
    slug: { current: "atelier-aquarelle-quais-sete" },
    categorie: "culture-art",
    ville: "Sète",
    departement: "Hérault",
    region: "Occitanie",
    duree: "3h",
    difficulte: "facile",
    nombrePlaces: 12,
    description: "Apprenez les bases de l'aquarelle en plein air le long des canaux de Sète. Matériel fourni, aucune expérience requise.",
    prix: 45,
    image: {
      url: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80",
      alt: "Personne peignant à l'aquarelle en plein air, palette de couleurs à la main",
    },
  },
  {
    _id: "a3",
    nom: "Formation : maîtriser son smartphone en 1 journée",
    slug: { current: "formation-smartphone-1-journee" },
    categorie: "numerique-formation",
    ville: "Toulouse",
    departement: "Haute-Garonne",
    region: "Occitanie",
    duree: "Journée complète",
    difficulte: "facile",
    nombrePlaces: 10,
    description: "Appels vidéo, paiement sans contact, applications utiles... Devenez autonome avec votre smartphone en une journée conviviale.",
    prix: 0,
    image: {
      url: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80",
      alt: "Petit groupe souriant manipulant un smartphone lors d'un atelier numérique convivial",
    },
  },
  {
    _id: "a4",
    nom: "Yoga doux en plein air — Jardins de la Fontaine",
    slug: { current: "yoga-doux-jardins-fontaine-nimes" },
    categorie: "sport-bien-etre",
    ville: "Nîmes",
    departement: "Gard",
    region: "Occitanie",
    duree: "1h30",
    difficulte: "facile",
    nombrePlaces: 20,
    description: "Séance de yoga doux adaptée aux 55+, animée par une professeure certifiée. En plein air, au cœur des Jardins de la Fontaine à Nîmes.",
    prix: 12,
    image: {
      url: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&q=80",
      alt: "Séance de yoga doux sur tapis en plein air, dans un jardin verdoyant",
    },
  },
];

export const tickerItems = [
  "Santé & Vitalité",
  "Voyages & Évasion",
  "Argent & Patrimoine",
  "Loisirs & Culture",
  "Famille & Transmission",
  "Numérique & Société",
  "Bien-être & Psychologie",
  "La vie, à pleine voix",
];
