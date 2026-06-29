import { defineField, defineType } from "sanity";
import { SITE_NAME, SITE_BASELINE } from "../../lib/constants";

// Singleton — paramètres globaux du site
export const parametres = defineType({
  name: "parametres",
  title: "Paramètres du site",
  type: "document",
  fields: [
    defineField({
      name: "nomSite",
      title: "Nom du site",
      type: "string",
      validation: (Rule) => Rule.required(),
      initialValue: SITE_NAME,
    }),
    defineField({
      name: "baseline",
      title: "Baseline",
      type: "string",
      validation: (Rule) => Rule.max(120),
      initialValue: SITE_BASELINE,
    }),
    defineField({
      name: "logo",
      title: "Logo",
      type: "image",
      options: { hotspot: false },
      fields: [
        defineField({
          name: "alt",
          title: "Texte alternatif",
          type: "string",
          initialValue: SITE_NAME,
        }),
      ],
    }),
    defineField({
      name: "reseauxSociaux",
      title: "Réseaux sociaux",
      type: "object",
      fields: [
        { name: "facebook", type: "url", title: "Facebook" },
        { name: "instagram", type: "url", title: "Instagram" },
        { name: "linkedin", type: "url", title: "LinkedIn" },
        { name: "youtube", type: "url", title: "YouTube" },
      ],
    }),
    defineField({
      name: "emailContact",
      title: "Email de contact",
      type: "string",
      validation: (Rule) => Rule.email(),
    }),
    defineField({
      name: "adresse",
      title: "Adresse",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "texteFooter",
      title: "Texte footer (mentions légales courtes)",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "bannierNewsletter",
      title: "Bannière Newsletter",
      type: "object",
      fields: [
        { name: "titre", type: "string", title: "Titre" },
        { name: "sousTitre", type: "text", title: "Sous-titre" },
      ],
    }),
  ],
  preview: {
    select: {
      title: "nomSite",
      subtitle: "baseline",
    },
  },
});
