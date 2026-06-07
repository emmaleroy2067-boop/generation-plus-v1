import { defineField, defineType } from "sanity";

export const auteur = defineType({
  name: "auteur",
  title: "Auteurs",
  type: "document",
  fields: [
    defineField({
      name: "nomComplet",
      title: "Nom complet",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug URL",
      type: "slug",
      options: { source: "nomComplet", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "photo",
      title: "Photo",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Texte alternatif",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "bioCourte",
      title: "Biographie courte",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.max(200),
    }),
    defineField({
      name: "specialite",
      title: "Rubrique principale",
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
      },
    }),
    defineField({
      name: "reseauxSociaux",
      title: "Réseaux sociaux",
      type: "object",
      fields: [
        { name: "linkedin", type: "url", title: "LinkedIn" },
        { name: "twitter", type: "url", title: "Twitter / X" },
        { name: "instagram", type: "url", title: "Instagram" },
      ],
    }),
  ],
  preview: {
    select: {
      title: "nomComplet",
      subtitle: "specialite",
      media: "photo",
    },
  },
});
