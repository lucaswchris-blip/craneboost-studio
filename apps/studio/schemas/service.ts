import { defineField, defineType } from 'sanity';

export const serviceSchema = defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Service Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Service Category',
      type: 'string',
      options: {
        list: [
          { title: 'Social Growth', value: 'Social Growth' },
          { title: 'Strategy', value: 'Strategy' },
          { title: 'Creative Design', value: 'Creative Design' },
          { title: 'Motion & Video', value: 'Motion & Video' },
          { title: 'Branding', value: 'Branding' },
          { title: 'Paid Media', value: 'Paid Media' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'published',
      title: 'Visible on Website',
      type: 'boolean',
      initialValue: true,
      description: 'Turn off to hide this service without deleting it.',
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      initialValue: 10,
    }),
    defineField({
      name: 'shortSummary',
      title: 'Short Summary (Homepage & Overview)',
      type: 'text',
      rows: 2,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Full Plain-Language Description',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'deliverables',
      title: 'Key Deliverables',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'image',
      title: 'Optional Service Visual',
      type: 'image',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Alt Text', type: 'string' })],
    }),
    defineField({
      name: 'enquiryLabel',
      title: 'Enquiry Button Label',
      type: 'string',
      initialValue: 'Request a Proposal',
    }),
  ],
  orderings: [
    { title: 'Display Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'title', subtitle: 'category', published: 'published', media: 'image' },
    prepare({ title, subtitle, published, media }) {
      return {
        title: published === false ? `[Hidden] ${title}` : title,
        subtitle,
        media,
      };
    },
  },
});
