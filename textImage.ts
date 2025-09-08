
import { defineType, defineField } from 'sanity'
export default defineType({
  name: 'textImage', title: 'Text + Bild', type: 'object', fields: [
    defineField({ name: 'title', type: 'string', title: 'Titel' }),
    defineField({ name: 'text', type: 'text', title: 'Text' }),
    defineField({ name: 'image', type: 'image', title: 'Bild' }),
    defineField({ name: 'flip', type: 'boolean', title: 'Bild rechts?', initialValue: false }),
  ]
})
