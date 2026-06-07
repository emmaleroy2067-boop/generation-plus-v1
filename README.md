# Les Belles Années

Magazine digital de référence pour la génération 50+ active, cultivée et connectée.

**Stack :** Next.js 14 App Router · TypeScript · Tailwind CSS · Sanity.io v3 · Vercel

---

## Installation

### Prérequis

- Node.js 18+
- npm 9+
- Compte Sanity.io (gratuit)

### 1. Cloner et installer

```bash
git clone <url-du-repo>
cd les-belles-annees
npm install
```

### 2. Variables d'environnement

```bash
cp .env.local.example .env.local
```

Remplir `.env.local` avec vos valeurs (le `NEXT_PUBLIC_SANITY_PROJECT_ID` est déjà configuré : `9a6mitcg`).

### 3. Lancer en développement

```bash
npm run dev
```

Le site est accessible sur [http://localhost:3000](http://localhost:3000).

---

## Sanity Studio

Le studio Sanity permet de gérer tout le contenu (articles, activités, auteurs...).

### En développement (recommandé — plus rapide)

```bash
# Installer le CLI Sanity globalement
npm install -g sanity

# Se connecter à Sanity
npx sanity login

# Lancer le studio sur localhost:3333
sanity dev
```

### En production

Le studio est accessible sur `/studio` (ex : `https://les-belles-annees.fr/studio`).

---

## Structure du projet

```
src/
├── app/                    # Pages Next.js App Router
│   ├── page.tsx            # Homepage
│   ├── blog/
│   │   ├── page.tsx        # Hub blog
│   │   └── [slug]/page.tsx # Article individuel
│   ├── sante-vitalite/     # Rubrique
│   ├── argent-patrimoine/  # Rubrique
│   ├── voyages-evasion/    # Rubrique
│   ├── loisirs-culture/    # Rubrique
│   ├── famille-transmission/ # Rubrique
│   ├── numerique-societe/  # Rubrique
│   ├── bien-etre-psychologie/ # Rubrique
│   ├── activites/          # Page activités
│   └── a-propos/           # Page éditoriale
├── components/             # Composants React
│   ├── ui/                 # Button, Badge
│   ├── Nav.tsx
│   ├── Footer.tsx
│   ├── HeroEditorial.tsx
│   ├── ArticleCard.tsx
│   ├── RubriqueGrid.tsx
│   ├── ActiviteCard.tsx
│   ├── NewsletterBlock.tsx
│   ├── Ticker.tsx
│   ├── BlogFilters.tsx
│   ├── ArticleBody.tsx
│   ├── ReadingProgress.tsx
│   ├── SocialShare.tsx
│   ├── RelatedArticles.tsx
│   └── Breadcrumb.tsx
├── lib/
│   ├── design-system.ts    # Tokens couleurs, typographie, espacements
│   └── mock-data.ts        # Données de démo
└── sanity/
    ├── schemas/            # Schémas Sanity (article, activite, auteur, rubrique, parametres)
    ├── lib/
    │   ├── client.ts       # Client Sanity (CDN + preview)
    │   ├── queries.ts      # Requêtes GROQ
    │   └── image.ts        # Utilitaire images Sanity
    └── sanity.config.ts    # Config studio
```

---

## Workflow contenu Sanity

### Ajouter un article

1. Ouvrir le studio (`sanity dev` ou `/studio`)
2. Cliquer sur **Articles**
3. Remplir : titre, rubrique, auteur, date, image principale (avec alt), chapeau, corps
4. Publier

### Ajouter une activité

1. Ouvrir le studio
2. Cliquer sur **Activités**
3. Remplir les champs (ville, catégorie, difficulté, etc.)
4. Publier

### Paramètres du site

Aller dans **Paramètres du site** pour modifier le nom du site, la baseline, les liens réseaux sociaux et le texte de la newsletter.

---

## Déploiement sur Vercel

### Première fois

1. Pousser le code sur GitHub
2. Aller sur [vercel.com](https://vercel.com) et importer le projet
3. Ajouter les variables d'environnement dans les settings Vercel :
   - `NEXT_PUBLIC_SANITY_PROJECT_ID`
   - `NEXT_PUBLIC_SANITY_DATASET`
   - `NEXT_PUBLIC_SANITY_API_VERSION`
   - `NEXT_PUBLIC_SITE_URL`
   - `SANITY_API_READ_TOKEN` (optionnel, pour le preview)
4. Déployer

### Déploiements suivants

Tout commit sur `main` déclenche un déploiement automatique.

---

## Design System

Les tokens de design sont centralisés dans `src/lib/design-system.ts` :

- **Couleurs** : rouge `#D42B2B`, noir `#0A0A0A`, blanc chaud `#F8F5EF`, beige `#F2EBE0`
- **Rubriques** : chaque rubrique a sa couleur d'accent
- **Typographie** : Playfair Display (titres) + Bebas Neue (surtitre) + Barlow Condensed (corps)
- **Accessibilité** : WCAG AA, taille minimum 17px, focus visible, skip link, aria-labels

---

## Connexion Sanity (données réelles)

Actuellement, les pages utilisent des **données mock** (`src/lib/mock-data.ts`).

Pour connecter Sanity :

1. S'assurer que `.env.local` est rempli
2. Dans chaque page, remplacer `articlesMock` par un appel `client.fetch(articlesQuery)`
3. Les requêtes GROQ sont prêtes dans `src/sanity/lib/queries.ts`

Exemple de migration d'une page :

```ts
// Avant (mock)
const articles = articlesMock;

// Après (Sanity)
import { client } from "@/sanity/lib/client";
import { articlesQuery } from "@/sanity/lib/queries";
const articles = await client.fetch(articlesQuery);
```
