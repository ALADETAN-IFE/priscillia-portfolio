import { defineField, defineType } from 'sanity'

export const projectType = defineType({
  name: 'project',
  title: 'Projects',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Project Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category / Subtitle',
      type: 'string',
      description: 'Shown above the project title (e.g. "Tourism Web", "Logistics Website").',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'projectUrl',
      title: 'Project Link',
      type: 'string',
      description: 'Live URL, case study link, or "#" if not linked yet.',
      initialValue: '#',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Cover Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'toolsUsed',
      title: 'Tools Used',
      type: 'array',
      of: [{type: 'string'}],
      options: {
        list: [
          {title: 'Figma', value: 'Figma'},
          {title: 'Figjam', value: 'Figjam'},
          {title: 'Framer', value: 'Framer'},
          {title: 'Webflow', value: 'Webflow'},
          {title: 'Adobe XD', value: 'Adobe XD'},
          {title: 'Sketch', value: 'Sketch'},
        ],
      },
      initialValue: ['Figma', 'Figjam'],
    }),
    defineField({
      name: 'customTools',
      title: 'Custom Tools (Optional)',
      description:
        'Add any tool not listed above, or upload your own icon to override a preset icon.',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'name',
              title: 'Tool Name',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'icon',
              title: 'Tool Icon',
              type: 'image',
              options: {accept: 'image/svg+xml,image/png,image/webp,image/jpeg'},
            }),
          ],
          preview: {
            select: {
              title: 'name',
              media: 'icon',
            },
          },
        },
      ],
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first (e.g. 1, 2, 3...).',
    }),
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [
        {field: 'order', direction: 'asc'},
        {field: '_createdAt', direction: 'desc'},
      ],
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'category',
      media: 'image',
    },
  },
})
