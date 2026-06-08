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
      title: "Département (Occitanie)",
      type: "string",
      options: {
        list: [
          { title: "Hérault", value: "Hérault" },
          { title: "Gard", value: "Gard" },
          { title: "Haute-Garonne", value: "Haute-Garonne" },
          { title: "Aude", value: "Aude" },
          { title: "Pyrénées-Orientales", value: "Pyrénées-Orientales" },
          { title: "Lozère", value: "Lozère" },
          { title: "Aveyron", value: "Aveyron" },
          { title: "Lot", value: "Lot" },
          { title: "Tarn", value: "Tarn" },
          { title: "Tarn-et-Garonne", value: "Tarn-et-Garonne" },
          { title: "Ariège", value: "Ariège" },
          { title: "Gers", value: "Gers" },
          { title: "Hautes-Pyrénées", value: "Hautes-Pyrénées" },
        ],
        layout: "dropdown",
      },
    }),
    defineField({
      name: "region",
      title: "Région",
      type: "string",
      initialValue: "Occitanie",
      readOnly: true,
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
          title: "Texte alternatif (obligatoire)",
          type: "string",
          description:
            "Décrivez la scène précisément. Évitez les termes senior, retraité, âgé. Ex : « Groupe en randonnée dans les Cévennes sous le soleil ».",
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
