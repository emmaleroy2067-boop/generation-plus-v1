import { defineField, defineType } from "sanity";

export const rubrique = defineType({
  name: "rubrique",
  title: "Rubriques",
  type: "document",
  fields: [
    defineField({
      name: "nom",
      title: "Nom de la rubrique",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug URL",
      type: "slug",
      options: { source: "nom", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "descriptionCourte",
      title: "Description courte",
      type: "text",
      rows: 2,
      validation: (Rule) => Rule.max(160),
    }),
    defineField({
      name: "couleurAccent",
      title: "Couleur accent (hex)",
      type: "string",
      description: "Ex : #6B8F71",
      validation: (Rule) =>
        Rule.regex(/^#[0-9A-Fa-f]{6}$/, { name: "hex color" }),
    }),
    defineField({
      name: "imageCouverture",
      title: "Image de couverture",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Texte alternatif",
          type: "string",
          validation: (Rule) => Rule.required(),
        }),
      ],
    }),
    defineField({
      name: "metaDescription",
      title: "Meta description SEO",
      type: "text",
      rows: 2,
      validation: (Rule) => Rule.max(160),
    }),
  ],
  preview: {
    select: {
      title: "nom",
      subtitle: "couleurAccent",
      media: "imageCouverture",
    },
  },
});
