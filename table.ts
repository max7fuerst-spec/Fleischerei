
import { defineType, defineField } from 'sanity'
export default defineType({
  name: 'tableBlock', title: 'Tabelle/Preisliste', type: 'object', fields: [
    defineField({ name: 'title', type: 'string', title: 'Titel' }),
    defineField({ name: 'columns', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'rows', type: 'array', of: [{ type: 'array', of: [{ type: 'string' }] }] }),
  ]
})
