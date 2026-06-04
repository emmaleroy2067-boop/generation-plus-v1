import { defineField, defineType } from "sanity";

export const activite = defineType({
  name: "activite",
  title: "Activités",
  type: "document",
  fields: [
    defineField({
      name: "nom",
      title: "Nom de l'activité",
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
      name: "categorie",
      title: "Catégorie",
      type: "string",
      options: {
        list: [
          { title: "Sport & Bien-être", value: "sport-bien-etre" },
          { title: "Culture & Art", value: "culture-art" },
          { title: "Voyage & Découverte", value: "voyage-decouverte" },
          { title: "Gastronomie", value: "gastronomie" },
          { title: "Numérique & Formation", value: "numerique-formation" },
          { title: "Nature & Jardinage", value: "nature-jardinage" },
          { title: "Bénévolat & Solidarité", value: "benevolat-solidarite" },
        ],
        layout: "dropdown",
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "ville",
      title: "Ville",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "departement",
      title: "Département",
      type: "string",
    }),
    defineField({
      name: "duree",
      title: "Durée",
      type: "string",
      description: "Ex : 2h, Demi-journée, 3 jours",
    }),
    defineField({
      name: "difficulte",
      title: "Niveau de difficulté",
      type: "string",
      options: {
        list: [
          { title: "Facile", value: "facile" },
          { title: "Intermédiaire", value: "intermediaire" },
          { title: "Avancé", value: "avance" },
        ],
        layout: "radio",
      },
    }),
    defineField({
      name: "nombrePlaces",
      title: "Nombre de places",
      type: "number",
      validation: (Rule) => Rule.min(1),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 5,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "image",
      title: "Image",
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
      name: "lienInscription",
      title: "Lien d'inscription",
      type: "url",
    }),
    defineField({
      name: "dates",
      title: "Date(s)",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "date", type: "datetime", title: "Date et heure" },
            { name: "placesRestantes", type: "number", title: "Places restantes" },
          ],
          preview: {
            select: { title: "date" },
          },
        },
      ],
    }),
    defineField({
      name: "prix",
      title: "Prix (laisser vide si gratuit)",
      type: "number",
      description: "En euros",
      validation: (Rule) => Rule.min(0),
    }),
    defineField({
      name: "organisateur",
      title: "Organisateur",
      type: "string",
    }),
  ],
  preview: {
    select: {
      title: "nom",
      subtitle: "ville",
      media: "image",
    },
    prepare({ title, subtitle, media }) {
      return { title, subtitle: subtitle || "Ville non précisée", media };
    },
  },
});
