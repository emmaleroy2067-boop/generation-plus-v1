// Données mock — utilisées quand Sanity n'est pas connecté

export type ArticleMock = {
  _id: string;
  titre: string;
  slug: { current: string };
  rubrique: string;
  datePublication: string;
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
    datePublication: "2024-11-15T09:00:00Z",
    chapeau: "Une étude de l'Inserm confirme que la marche quotidienne réduit de 35% le risque cardiovasculaire chez les plus de 55 ans. Nos conseils pratiques.",
    tempsLecture: 6,
    enAvant: true,
    imagePrincipale: {
      url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&q=80",
      alt: "Couple marchant dans un parc ensoleillé",
    },
    auteur: { nomComplet: "Dr. Marie Fontaine", bioCourte: "Médecin gériatre, spécialiste en prévention" },
  },
  {
    _id: "2",
    titre: "Investir en SCPI après 60 ans : la stratégie des experts",
    slug: { current: "investir-scpi-apres-60-ans" },
    rubrique: "argent-patrimoine",
    datePublication: "2024-11-12T08:00:00Z",
    chapeau: "Les SCPI offrent un rendement moyen de 4,5% sans les contraintes de la gestion locative directe. Guide complet pour bien choisir.",
    tempsLecture: 8,
    imagePrincipale: {
      url: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80",
      alt: "Graphiques financiers et planning retraite",
    },
    auteur: { nomComplet: "Laurent Mercier" },
  },
  {
    _id: "3",
    titre: "Retraite au Portugal : ce que personne ne vous dit avant de partir",
    slug: { current: "retraite-portugal-guide-complet" },
    rubrique: "voyages-evasion",
    datePublication: "2024-11-10T10:00:00Z",
    chapeau: "Lisbonne, Porto ou l'Algarve ? Fiscalité, logement, santé : tout ce qu'il faut savoir pour préparer votre installation au soleil.",
    tempsLecture: 12,
    imagePrincipale: {
      url: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=1200&q=80",
      alt: "Vue sur Lisbonne et le Tage au coucher de soleil",
    },
    auteur: { nomComplet: "Sophie Arnaud" },
  },
  {
    _id: "4",
    titre: "Apprendre le piano à 65 ans : le témoignage de Claude",
    slug: { current: "apprendre-piano-65-ans-temoignage" },
    rubrique: "loisirs-culture",
    datePublication: "2024-11-08T09:00:00Z",
    chapeau: "Il a commencé les cours de piano à la retraite. Deux ans plus tard, Claude se produit lors des concerts de son école de musique. Son secret.",
    tempsLecture: 5,
    imagePrincipale: {
      url: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=1200&q=80",
      alt: "Mains sur un clavier de piano",
    },
    auteur: { nomComplet: "Isabelle Dumont" },
  },
  {
    _id: "5",
    titre: "Parler de sa succession à ses enfants : le guide bienveillant",
    slug: { current: "succession-parler-enfants-guide" },
    rubrique: "famille-transmission",
    datePublication: "2024-11-05T11:00:00Z",
    chapeau: "Aborder le sujet de l'héritage en famille évite 80% des conflits post-décès. Voici comment engager cette conversation délicate avec sérénité.",
    tempsLecture: 7,
    imagePrincipale: {
      url: "https://images.unsplash.com/photo-1511895426328-dc8714191011?w=1200&q=80",
      alt: "Famille réunie autour d'une table",
    },
    auteur: { nomComplet: "Me. Françoise Lebrun" },
  },
  {
    _id: "6",
    titre: "ChatGPT pour les seniors : 10 usages qui changent la vie",
    slug: { current: "chatgpt-seniors-10-usages" },
    rubrique: "numerique-societe",
    datePublication: "2024-11-03T08:00:00Z",
    chapeau: "De la rédaction de courriers à la recherche médicale, l'IA générative est devenue un assistant précieux. Tuto pas à pas, sans jargon.",
    tempsLecture: 9,
    imagePrincipale: {
      url: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1200&q=80",
      alt: "Senior utilisant un ordinateur portable",
    },
    auteur: { nomComplet: "Thomas Renard" },
  },
  {
    _id: "7",
    titre: "La méditation pleine conscience : 8 semaines pour transformer votre quotidien",
    slug: { current: "meditation-pleine-conscience-8-semaines" },
    rubrique: "bien-etre-psychologie",
    datePublication: "2024-11-01T09:00:00Z",
    chapeau: "Le programme MBSR, validé scientifiquement, réduit l'anxiété de 40% en 8 semaines. Nos instructeurs certifiés vous guident pas à pas.",
    tempsLecture: 10,
    imagePrincipale: {
      url: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1200&q=80",
      alt: "Femme méditant dans un jardin",
    },
    auteur: { nomComplet: "Dr. Anne Beaumont" },
  },
  {
    _id: "8",
    titre: "Alimentation anti-inflammatoire : le régime méditerranéen revisité",
    slug: { current: "alimentation-anti-inflammatoire-mediterraneen" },
    rubrique: "sante-vitalite",
    datePublication: "2024-10-28T10:00:00Z",
    chapeau: "Huile d'olive, légumineuses, poissons gras : les dernières recherches confirment les bienfaits du régime méditerranéen sur la longévité.",
    tempsLecture: 7,
    imagePrincipale: {
      url: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1200&q=80",
      alt: "Assiette colorée de légumes méditerranéens",
    },
    auteur: { nomComplet: "Dr. Marie Fontaine" },
  },
];

export const activitesMock: ActiviteMock[] = [
  {
    _id: "a1",
    nom: "Randonnée en Beaujolais — Circuit des vignes",
    slug: { current: "randonnee-beaujolais-circuit-vignes" },
    categorie: "sport-bien-etre",
    ville: "Villefranche-sur-Saône",
    departement: "Rhône",
    duree: "Demi-journée",
    difficulte: "facile",
    nombrePlaces: 15,
    description: "Découvrez les paysages magnifiques du Beaujolais lors d'une randonnée guidée à travers les vignes. Apéritif vigneron inclus au retour.",
    prix: 25,
    image: {
      url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80",
      alt: "Vignes du Beaujolais en automne",
    },
  },
  {
    _id: "a2",
    nom: "Atelier aquarelle — Peindre Paris",
    slug: { current: "atelier-aquarelle-peindre-paris" },
    categorie: "culture-art",
    ville: "Paris",
    departement: "Paris",
    duree: "3h",
    difficulte: "facile",
    nombrePlaces: 12,
    description: "Apprenez les bases de l'aquarelle en plein air au bord de la Seine. Matériel fourni, aucune expérience requise.",
    prix: 45,
    image: {
      url: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80",
      alt: "Artiste peignant en plein air",
    },
  },
  {
    _id: "a3",
    nom: "Formation : maîtriser son smartphone en 1 journée",
    slug: { current: "formation-smartphone-1-journee" },
    categorie: "numerique-formation",
    ville: "Lyon",
    departement: "Rhône",
    duree: "Journée complète",
    difficulte: "facile",
    nombrePlaces: 10,
    description: "Appels vidéo, paiement sans contact, applications utiles... Devenez autonome avec votre smartphone en une journée conviviale.",
    prix: 0,
    image: {
      url: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80",
      alt: "Groupe de seniors avec des smartphones",
    },
  },
  {
    _id: "a4",
    nom: "Yoga doux en plein air — Parc de la Tête d'Or",
    slug: { current: "yoga-doux-parc-tete-or-lyon" },
    categorie: "sport-bien-etre",
    ville: "Lyon",
    departement: "Rhône",
    duree: "1h30",
    difficulte: "facile",
    nombrePlaces: 20,
    description: "Séance de yoga doux adaptée aux 50+, animée par une professeure certifiée. En plein air, au coeur du plus grand parc de Lyon.",
    prix: 12,
    image: {
      url: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&q=80",
      alt: "Séance de yoga en plein air",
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
  "La vie commence à 50 ans",
];
