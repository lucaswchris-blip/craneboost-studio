import { defineField, defineType } from 'sanity';

export const testimonialSchema = defineType({
  name: 'testimonial',
  title: 'Verified Client Testimonial',
  type: 'document',
  description:
    'Add only verified client feedback here. Published testimonials automatically appear on the website when the Testimonials section is enabled.',
  fields: [
    defineField({
      name: 'clientName',
      title: 'Client Full Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'roleOrCompany',
      title: 'Role & Business Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'quote',
      title: 'Verified Testimonial Quote',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required().min(15),
    }),
    defineField({
      name: 'projectTitle',
      title: 'Related Project / Engagement (Optional)',
      type: 'string',
    }),
    defineField({
      name: 'published',
      title: 'Display on Website',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: { title: 'clientName', subtitle: 'roleOrCompany', published: 'published' },
    prepare({ title, subtitle, published }) {
      return {
        title: published ? title : `[Hidden] ${title}`,
        subtitle,
      };
    },
  },
});
