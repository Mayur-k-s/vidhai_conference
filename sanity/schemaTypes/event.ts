import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'event',
    title: 'Conference Event',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Event Title',
            type: 'string',
        }),
        defineField({
            name: 'day',
            title: 'Day',
            type: 'string',
            options: {
                list: [
                    { title: 'Day 1', value: 'day1' },
                    { title: 'Day 2', value: 'day2' },
                ],
            },
            initialValue: 'day1',
        }),
        defineField({
            name: 'startTime',
            title: 'Start Time',
            type: 'datetime',
        }),
        defineField({
            name: 'endTime',
            title: 'End Time',
            type: 'datetime',
        }),
        defineField({
            name: 'description',
            title: 'Description',
            type: 'text',
        }),
        defineField({
            name: 'learnings',
            title: 'Student Learnings (What they learned)',
            type: 'array',
            of: [{ type: 'string' }],
        }),
        defineField({
            name: 'image',
            title: 'Event Image',
            type: 'image',
            options: {
                hotspot: true,
            }
        }),
    ],
    preview: {
        select: {
            title: 'title',
            subtitle: 'day',
            media: 'image',
        }
    }
})
