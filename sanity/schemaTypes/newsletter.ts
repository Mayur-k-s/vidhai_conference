import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'newsletter',
    title: 'Newsletter Update',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Headline',
            type: 'string',
        }),
        defineField({
            name: 'publishedAt',
            title: 'Published At',
            type: 'datetime',
            initialValue: () => new Date().toISOString(),
        }),
        defineField({
            name: 'content',
            title: 'Content',
            type: 'text',
        }),
        defineField({
            name: 'author',
            title: 'Author',
            type: 'string',
            initialValue: 'Admin',
        }),
        defineField({
            name: 'isBreaking',
            title: 'Breaking News?',
            type: 'boolean',
            initialValue: false,
        }),
    ],
})
