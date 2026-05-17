import { defineField, defineType } from 'sanity'

export const activite = defineType({
  name: 'activite',
  title: 'Activités',
  type: 'document',
  fields: [
    defineField({
      name: 'nom',
      title: 'Nom',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'nom', maxLength: 96 },
      validation: (Rule) => Rule.required(),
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
      name: 'description',
      title: 'Description courte',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'contenu',
      title: 'Description détaillée',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'H2', value: 'h2' },
            { title: 'H3', value: 'h3' },
          ],
        },
        { type: 'image', options: { hotspot: true } },
      ],
    }),
    defineField({
      name: 'categorie',
      title: 'Catégorie',
      type: 'string',
      options: {
        list: [
          { title: 'Sport & Fitness', value: 'sport' },
          { title: 'Culture & Arts', value: 'culture' },
          { title: 'Nature & Plein air', value: 'nature' },
          { title: 'Social & Rencontres', value: 'social' },
          { title: 'Créativité', value: 'creativite' },
          { title: 'Bien-être', value: 'bien-etre' },
        ],
      },
    }),
    defineField({
      name: 'niveauDifficulte',
      title: 'Niveau de difficulté',
      type: 'string',
      options: {
        list: [
          { title: 'Facile', value: 'facile' },
          { title: 'Modéré', value: 'modere' },
          { title: 'Difficile', value: 'difficile' },
        ],
      },
    }),
    defineField({
      name: 'duree',
      title: 'Durée estimée',
      type: 'string',
      description: 'Ex : 1h, 30 min, demi-journée',
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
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
      title: 'nom',
      subtitle: 'categorie',
      media: 'image',
    },
  },
})
