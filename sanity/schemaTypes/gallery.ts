import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'gallery',
    title: 'Cultural Highlights',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
        }),
        defineField({
            name: 'images',
            title: 'Images',
            type: 'array',
            of: [{ type: 'image', options: { hotspot: true } }],
        }),
        defineField({
            name: 'description',
            title: 'Description of the cultural event',
            type: 'text',
        }),
    ],
})
