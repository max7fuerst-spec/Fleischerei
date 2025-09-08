
import { defineType, defineField } from 'sanity'
export default defineType({
  name: 'page', title: 'Seite', type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', title: 'Titel' }),
    defineField({ name: 'slug', type: 'slug', title: 'Slug', options: { source: 'title' } }),
    defineField({ name: 'modules', title: 'Module', type: 'array',
      of: [{ type: 'hero' },{ type: 'cardsGrid' },{ type: 'textImage' },{ type: 'ctaBand' },{ type: 'tableBlock' },{ type: 'contactBlock' }]
    }),
  ]
})
