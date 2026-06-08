import { defineField, defineType } from "sanity";

export const article = defineType({
  name: "article",
  title: "Articles",
  type: "document",
  fields: [
    defineField({
      name: "titre",
      title: "Titre",
      type: "string",
      validation: (Rule) => Rule.required().max(120),
    }),
    defineField({
      name: "slug",
      title: "Slug URL",
      type: "slug",
      options: { source: "titre", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "rubrique",
      title: "Rubrique",
      type: "string",
      options: {
        list: [
          { title: "Santé & Vitalité", value: "sante-vitalite" },
          { title: "Argent & Patrimoine", value: "argent-patrimoine" },
          { title: "Voyages & Évasion", value: "voyages-evasion" },
          { title: "Loisirs & Culture", value: "loisirs-culture" },
          { title: "Famille & Transmission", value: "famille-transmission" },
          { title: "Numérique & Société", value: "numerique-societe" },
          { title: "Bien-être & Psychologie", value: "bien-etre-psychologie" },
        ],
        layout: "radio",
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "auteur",
      title: "Auteur",
      type: "reference",
      to: [{ type: "auteur" }],
    }),
    defineField({
      name: "datePublication",
      title: "Date de publication",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: "dateModification",
      title: "Date de dernière mise à jour",
      type: "datetime",
      description: "Si renseignée et plus récente que la publication, affichée comme « Mis à jour le… »",
    }),
    defineField({
      name: "imagePrincipale",
      title: "Image principale",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Texte alternatif (obligatoire)",
          type: "string",
          description:
            "Décrivez la scène précisément. Évitez les termes senior, retraité, âgé. Ex : « Femme aux cheveux argentés riant en terrasse à Montpellier ».",
          validation: (Rule) =>
            Rule.required()
              .min(20)
              .warning("Décrivez la scène en au moins 20 caractères, sans terme générique.")
              .custom((value?: string) => {
                if (!value) return true;
                const interdits = ["senior", "retraité", "retraite", "âgé", "personne âgée", "troisième âge"];
                const v = value.toLowerCase();
                const trouve = interdits.find((mot) => v.includes(mot));
                return trouve ? `Évitez le terme « ${trouve} » : décrivez plutôt la scène.` : true;
              }),
        }),
        defineField({
          name: "credit",
          title: "Crédit photo",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "chapeau",
      title: "Chapeau (extrait SEO, max 160 caractères)",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required().max(160),
    }),
    defineField({
      name: "corps",
      title: "Corps de l'article",
      type: "array",
      of: [
        {
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Titre H2", value: "h2" },
            { title: "Titre H3", value: "h3" },
            { title: "Citation", value: "blockquote" },
          ],
          lists: [
            { title: "Liste à puces", value: "bullet" },
            { title: "Liste numérotée", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Gras", value: "strong" },
              { title: "Italique", value: "em" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Lien",
                fields: [
                  {
                    name: "href",
                    type: "url",
                    title: "URL",
                    validation: (Rule) =>
                      Rule.uri({ scheme: ["http", "https", "mailto", "tel"] }),
                  },
                  {
                    name: "blank",
                    type: "boolean",
                    title: "Ouvrir dans un nouvel onglet",
                    initialValue: false,
                  },
                ],
              },
            ],
          },
        },
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            {
              name: "alt",
              type: "string",
              title: "Texte alternatif",
            },
            {
              name: "caption",
              type: "string",
              title: "Légende",
            },
          ],
        },
      ],
    }),
    defineField({
      name: "tempsLecture",
      title: "Temps de lecture (en minutes)",
      type: "number",
      description: "Calculé automatiquement ou à saisir manuellement",
      validation: (Rule) => Rule.min(1).max(60),
    }),
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
    defineField({
      name: "enAvant",
      title: "Article à la une",
      type: "boolean",
      initialValue: false,
    }),
    // SEO
    defineField({
      name: "metaTitle",
      title: "Meta titre (SEO)",
      type: "string",
      validation: (Rule) => Rule.max(60),
    }),
    defineField({
      name: "metaDescription",
      title: "Meta description (SEO)",
      type: "text",
      rows: 2,
      validation: (Rule) => Rule.max(160),
    }),
    defineField({
      name: "ogImage",
      title: "Image Open Graph",
      type: "image",
      description: "Image de partage réseaux sociaux (1200x630px recommandé)",
    }),
  ],
  preview: {
    select: {
      title: "titre",
      subtitle: "rubrique",
      media: "imagePrincipale",
    },
    prepare({ title, subtitle, media }) {
      const labels: Record<string, string> = {
        "sante-vitalite": "Santé & Vitalité",
        "argent-patrimoine": "Argent & Patrimoine",
        "voyages-evasion": "Voyages & Évasion",
        "loisirs-culture": "Loisirs & Culture",
        "famille-transmission": "Famille & Transmission",
        "numerique-societe": "Numérique & Société",
        "bien-etre-psychologie": "Bien-être & Psychologie",
      };
      return {
        title,
        subtitle: subtitle ? labels[subtitle] || subtitle : "Sans rubrique",
        media,
      };
    },
  },
  orderings: [
    {
      title: "Date de publication (récent d'abord)",
      name: "datePublicationDesc",
      by: [{ field: "datePublication", direction: "desc" }],
    },
  ],
});
