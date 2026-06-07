import { groq } from "next-sanity";

// Fragment auteur réutilisable
const auteurFragment = groq`
  auteur-> {
    _id, nomComplet, slug, photo, bioCourte, specialite
  }
`;

// ---- Articles ----

export const articlesQuery = groq`
  *[_type == "article"] | order(datePublication desc) {
    _id, titre, slug, rubrique, datePublication, chapeau, tempsLecture, enAvant,
    imagePrincipale { asset->, alt },
    ${auteurFragment}
  }
`;

export const articlesRecentsQuery = groq`
  *[_type == "article"] | order(datePublication desc)[0...$limit] {
    _id, titre, slug, rubrique, datePublication, chapeau, tempsLecture,
    imagePrincipale { asset->, alt },
    ${auteurFragment}
  }
`;

export const articleUneQuery = groq`
  *[_type == "article" && enAvant == true] | order(datePublication desc)[0] {
    _id, titre, slug, rubrique, datePublication, chapeau, tempsLecture,
    imagePrincipale { asset->, alt },
    ${auteurFragment}
  }
`;

export const articleBySlugQuery = groq`
  *[_type == "article" && slug.current == $slug][0] {
    _id, titre, slug, rubrique, datePublication, chapeau, corps, tempsLecture, tags,
    imagePrincipale { asset->, alt, credit },
    metaTitle, metaDescription, ogImage,
    ${auteurFragment}
  }
`;

export const articlesParRubriqueQuery = groq`
  *[_type == "article" && rubrique == $rubrique] | order(datePublication desc) {
    _id, titre, slug, rubrique, datePublication, chapeau, tempsLecture,
    imagePrincipale { asset->, alt },
    ${auteurFragment}
  }
`;

export const articlesLiesQuery = groq`
  *[_type == "article" && rubrique == $rubrique && slug.current != $slug] | order(datePublication desc)[0..2] {
    _id, titre, slug, rubrique, datePublication, chapeau, tempsLecture,
    imagePrincipale { asset->, alt }
  }
`;

export const blogQuery = groq`
  *[_type == "article" && (!defined($rubrique) || rubrique == $rubrique)] | order(datePublication desc) [$debut...$fin] {
    _id, titre, slug, rubrique, datePublication, chapeau, tempsLecture,
    imagePrincipale { asset->, alt },
    ${auteurFragment}
  }
`;

export const blogCountQuery = groq`
  count(*[_type == "article" && (!defined($rubrique) || rubrique == $rubrique)])
`;

// ---- Activités ----

export const activitesQuery = groq`
  *[_type == "activite"] | order(_createdAt desc) {
    _id, nom, slug, categorie, ville, departement, duree, difficulte, nombrePlaces,
    description, prix, organisateur,
    image { asset->, alt },
    dates
  }
`;

export const activitesParCategorieQuery = groq`
  *[_type == "activite" && (!defined($categorie) || categorie == $categorie)] | order(_createdAt desc) {
    _id, nom, slug, categorie, ville, departement, duree, difficulte, nombrePlaces,
    description, prix,
    image { asset->, alt }
  }
`;

export const activiteBySlugQuery = groq`
  *[_type == "activite" && slug.current == $slug][0] {
    _id, nom, slug, categorie, ville, departement, duree, difficulte, nombrePlaces,
    description, lienInscription, prix, organisateur,
    image { asset->, alt },
    dates
  }
`;

// ---- Paramètres ----

export const parametresQuery = groq`
  *[_type == "parametres"][0] {
    nomSite, baseline, emailContact, adresse, texteFooter,
    logo { asset-> },
    reseauxSociaux,
    bannierNewsletter
  }
`;
