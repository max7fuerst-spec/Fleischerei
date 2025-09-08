
import { defineType, defineField } from 'sanity'
export default defineType({
  name: 'hero', title: 'Hero', type: 'object', fields: [
    defineField({ name: 'headline', type: 'string', title: 'Headline' }),
    defineField({ name: 'subline', type: 'text', title: 'Subline' }),
    defineField({ name: 'image', type: 'image', title: 'Hintergrundbild' }),
    defineField({ name: 'primaryCta', type: 'object', title: 'Primärer CTA', fields: [
      { name: 'label', type: 'string', title: 'Label' },
      { name: 'href', type: 'string', title: 'Link' }
    ]}),
    defineField({ name: 'secondaryCta', type: 'object', title: 'Sekundärer CTA', fields: [
      { name: 'label', type: 'string' },
      { name: 'href', type: 'string' }
    ]})
  ]
})
