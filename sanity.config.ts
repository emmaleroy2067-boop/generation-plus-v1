import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './src/sanity/schemas'

export default defineConfig({
  name: 'les-belles-annees',
  title: 'Les Belles Années',
  projectId: '9a6mitcg',
  dataset: 'production',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Contenu')
          .items([
            S.listItem()
              .title('Articles')
              .child(S.documentTypeList('article').title('Articles')),
            S.listItem()
              .title('Activités')
              .child(S.documentTypeList('activite').title('Activités')),
            S.listItem()
              .title('Conseils')
              .child(S.documentTypeList('conseil').title('Conseils')),
          ]),
    }),
    visionTool(),
  ],
  schema: { types: schemaTypes },
})
