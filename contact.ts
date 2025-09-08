
import { defineType, defineField } from 'sanity'
export default defineType({
  name: 'contactBlock', title: 'Kontaktblock', type: 'object', fields: [
    defineField({ name: 'title', type: 'string', title: 'Titel' }),
    defineField({ name: 'subtitle', type: 'string', title: 'Untertitel' }),
    defineField({ name: 'showMap', type: 'boolean', title: 'Karte anzeigen', initialValue: true }),
  ]
})
