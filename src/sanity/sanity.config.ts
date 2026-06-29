import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemas";
import { SITE_NAME } from "../lib/constants";

export default defineConfig({
  name: "generation-plus",
  title: SITE_NAME,
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title(SITE_NAME)
          .items([
            // Articles groupés par rubrique
            S.listItem()
              .title("Articles")
              .child(
                S.list()
                  .title("Articles par rubrique")
                  .items([
                    S.listItem()
                      .title("Tous les articles")
                      .child(S.documentTypeList("article").title("Tous les articles")),
                    S.divider(),
                    ...([
                      { slug: "sante-vitalite", label: "Santé & Vitalité" },
                      { slug: "argent-patrimoine", label: "Argent & Patrimoine" },
                      { slug: "voyages-evasion", label: "Voyages & Évasion" },
                      { slug: "loisirs-culture", label: "Loisirs & Culture" },
                      { slug: "famille-transmission", label: "Famille & Transmission" },
                      { slug: "numerique-societe", label: "Numérique & Société" },
                      { slug: "bien-etre-psychologie", label: "Bien-être & Psychologie" },
                    ].map((r) =>
                      S.listItem()
                        .title(r.label)
                        .child(
                          S.documentTypeList("article")
                            .title(r.label)
                            .filter('_type == "article" && rubrique == $rubrique')
                            .params({ rubrique: r.slug })
                        )
                    )),
                  ])
              ),
            // Activités
            S.listItem()
              .title("Activités")
              .child(S.documentTypeList("activite").title("Activités")),
            S.divider(),
            // Auteurs
            S.listItem()
              .title("Auteurs")
              .child(S.documentTypeList("auteur").title("Auteurs")),
            // Rubriques
            S.listItem()
              .title("Rubriques")
              .child(S.documentTypeList("rubrique").title("Rubriques")),
            S.divider(),
            // Paramètres singleton
            S.listItem()
              .title("Paramètres du site")
              .child(
                S.document()
                  .schemaType("parametres")
                  .documentId("parametres-singleton")
              ),
          ]),
    }),
    visionTool(),
  ],
  schema: { types: schemaTypes },
});
