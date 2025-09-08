
import { defineType, defineField } from 'sanity'
export default defineType({
  name: 'settings', title: 'Settings', type: 'document',
  fields: [
    defineField({ name: 'brandTitle', type: 'string', title: 'Brand Title' }),
    defineField({ name: 'logo', type: 'image', title: 'Logo' }),
    defineField({ name: 'contact', type: 'object', title: 'Kontakt', fields: [
      { name: 'address', type: 'string', title: 'Adresse' },
      { name: 'phone', type: 'string', title: 'Telefon' },
      { name: 'email', type: 'string', title: 'E-Mail' },
      { name: 'mapUrl', type: 'url', title: 'Kartenlink' },
    ]}),
    defineField({ name: 'social', type: 'object', title: 'Social', fields: [
      { name: 'instagram', type: 'url', title: 'Instagram' },
      { name: 'facebook', type: 'url', title: 'Facebook' },
    ]}),
  ]
})
