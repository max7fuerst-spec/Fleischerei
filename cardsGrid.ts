
import { defineType, defineField } from 'sanity'
export default defineType({
  name: 'cardsGrid', title: 'Karten-Grid', type: 'object', fields: [
    defineField({ name: 'title', type: 'string', title: 'Titel' }),
    defineField({ name: 'items', type: 'array', title: 'Karten', of: [{ type: 'object', fields: [
      { name: 'title', type: 'string', title: 'Titel' },
      { name: 'text', type: 'text', title: 'Text' },
      { name: 'image', type: 'image', title: 'Bild' },
      { name: 'href', type: 'string', title: 'Link' },
    ] }]}),
    defineField({ name: 'columns', type: 'number', title: 'Spalten (2-4)', initialValue: 3 }),
  ]
})
