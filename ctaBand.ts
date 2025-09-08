
import { defineType, defineField } from 'sanity'
export default defineType({
  name: 'ctaBand', title: 'CTA-Band', type: 'object', fields: [
    defineField({ name: 'text', type: 'string', title: 'Text' }),
    defineField({ name: 'label', type: 'string', title: 'Button-Label' }),
    defineField({ name: 'href', type: 'string', title: 'Link' }),
  ]
})
