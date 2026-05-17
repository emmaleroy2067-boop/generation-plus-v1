import { groq } from 'next-sanity'

// Articles
export const articlesQuery = groq`
  *[_type == "article"] | order(datePublication desc) {
    _id, titre, slug, image, resume, categorie, datePublication, enAvant
  }
`

export const articleBySlugQuery = groq`
  *[_type == "article" && slug.current == $slug][0] {
    _id, titre, slug, image, resume, contenu, categorie, datePublication
  }
`

export const articlesEnAvantQuery = groq`
  *[_type == "article" && enAvant == true] | order(datePublication desc)[0...3] {
    _id, titre, slug, image, resume, categorie, datePublication
  }
`

// Activités
export const activitesQuery = groq`
  *[_type == "activite"] | order(_createdAt desc) {
    _id, nom, slug, image, description, categorie, niveauDifficulte, duree, tags, enAvant
  }
`

export const activiteBySlugQuery = groq`
  *[_type == "activite" && slug.current == $slug][0] {
    _id, nom, slug, image, description, contenu, categorie, niveauDifficulte, duree, tags
  }
`

// Conseils
export const conseilsQuery = groq`
  *[_type == "conseil"] | order(datePublication desc) {
    _id, titre, slug, icone, image, resume, theme, datePublication, enAvant
  }
`

export const conseilBySlugQuery = groq`
  *[_type == "conseil" && slug.current == $slug][0] {
    _id, titre, slug, icone, image, resume, contenu, theme, datePublication
  }
`

export const conseilsEnAvantQuery = groq`
  *[_type == "conseil" && enAvant == true] | order(datePublication desc)[0...4] {
    _id, titre, slug, icone, resume, theme
  }
`
