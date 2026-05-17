import { defineField, defineType } from 'sanity'

export const conseil = defineType({
  name: 'conseil',
  title: 'Conseils',
  type: 'document',
  fields: [
    defineField({
      name: 'titre',
      title: 'Titre',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'titre', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'icone',
      title: 'Icône (emoji ou nom)',
      type: 'string',
      description: 'Ex : 💡, 🧘, 🌿',
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Texte alternatif',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'resume',
      title: 'Résumé',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'contenu',
      title: 'Contenu',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'H2', value: 'h2' },
            { title: 'H3', value: 'h3' },
          ],
          marks: {
            decorators: [
              { title: 'Gras', value: 'strong' },
              { title: 'Italique', value: 'em' },
            ],
          },
        },
        { type: 'image', options: { hotspot: true } },
      ],
    }),
    defineField({
      name: 'theme',
      title: 'Thème',
      type: 'string',
      options: {
        list: [
          { title: 'Santé', value: 'sante' },
          { title: 'Nutrition', value: 'nutrition' },
          { title: 'Mental & Émotions', value: 'mental' },
          { title: 'Relations', value: 'relations' },
          { title: 'Finances', value: 'finances' },
          { title: 'Numérique', value: 'numerique' },
        ],
      },
    }),
    defineField({
      name: 'datePublication',
      title: 'Date de publication',
      type: 'datetime',
    }),
    defineField({
      name: 'enAvant',
      title: 'Mettre en avant',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'titre',
      subtitle: 'theme',
      media: 'image',
    },
  },
})
