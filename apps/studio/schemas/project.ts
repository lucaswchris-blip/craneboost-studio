import { defineField, defineType } from 'sanity';

const CATEGORIES = [
  { title: 'Brand Identity', value: 'Brand Identity' },
  { title: 'Social Media Design', value: 'Social Media Design' },
  { title: 'Advertising Design', value: 'Advertising Design' },
  { title: 'Motion Graphics', value: 'Motion Graphics' },
  { title: 'Digital Campaigns', value: 'Digital Campaigns' },
  { title: 'Creative Direction', value: 'Creative Direction' },
];

export const projectSchema = defineType({
  name: 'project',
  title: 'Portfolio Project',
  type: 'document',
  groups: [
    { name: 'overview', title: 'Overview', default: true },
    { name: 'media', title: 'Images & Video Reels' },
    { name: 'details', title: 'Case Study Details' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Project Title',
      type: 'string',
      group: 'overview',
      validation: (Rule) => Rule.required().min(2),
    }),
    defineField({
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      group: 'overview',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'categories',
      title: 'Project Categories',
      type: 'array',
      group: 'overview',
      of: [{ type: 'string' }],
      options: { list: CATEGORIES },
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'featured',
      title: 'Mark as Featured',
      type: 'boolean',
      group: 'overview',
      initialValue: false,
      description: 'Featured projects are prioritized on the homepage.',
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      group: 'overview',
      initialValue: 10,
      description: 'Lower numbers appear first (e.g., 1, 2, 3...).',
    }),
    defineField({
      name: 'summary',
      title: 'Short Card Summary',
      type: 'text',
      rows: 2,
      group: 'overview',
      validation: (Rule) => Rule.required().max(220),
    }),
    defineField({
      name: 'introduction',
      title: 'Case Study Introduction',
      type: 'text',
      rows: 4,
      group: 'overview',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'behanceUrl',
      title: 'Original Behance Project URL',
      type: 'url',
      group: 'overview',
      validation: (Rule) => Rule.uri({ scheme: ['https', 'http'] }),
    }),
    defineField({
      name: 'publishedDate',
      title: 'Publish Date (Display)',
      type: 'string',
      group: 'overview',
      description: 'Example: May 28, 2026',
    }),
    defineField({
      name: 'thumbnail',
      title: 'Project Thumbnail Image (Sanity Upload)',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Image Alt Text (Accessibility)',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'thumbnailExternalUrl',
      title: 'Fallback External Thumbnail URL (Optional)',
      type: 'url',
      group: 'media',
      description: 'Used only when no Sanity image is uploaded above (e.g., verified Behance artwork URL).',
    }),
    defineField({
      name: 'coverImage',
      title: 'Case Study Cover Image (Sanity Upload)',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Image Alt Text (Accessibility)',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'coverExternalUrl',
      title: 'Fallback External Cover URL (Optional)',
      type: 'url',
      group: 'media',
    }),
    defineField({
      name: 'gallery',
      title: 'Project Artwork Gallery',
      type: 'array',
      group: 'media',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({ name: 'alt', title: 'Alt Text', type: 'string', validation: (R) => R.required() }),
            defineField({ name: 'caption', title: 'Optional Caption', type: 'string' }),
            defineField({
              name: 'aspect',
              title: 'Artwork Aspect Ratio',
              type: 'string',
              initialValue: 'square',
              options: {
                list: [
                  { title: 'Square (1:1)', value: 'square' },
                  { title: 'Widescreen Slide (2:1)', value: 'wide' },
                  { title: 'Landscape (16:10)', value: 'landscape' },
                  { title: 'Portrait Poster (4:5)', value: 'portrait' },
                ],
              },
            }),
            defineField({ name: 'externalUrl', title: 'Fallback External URL (Optional)', type: 'url' }),
          ],
        },
      ],
    }),
    defineField({
      name: 'videoEmbeds',
      title: 'Video Embeds (for Motion / Video Projects)',
      type: 'array',
      group: 'media',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'title', title: 'Reel Title', type: 'string', validation: (R) => R.required() }),
            defineField({ name: 'embedUrl', title: 'Embed URL', type: 'url', validation: (R) => R.required() }),
            defineField({ name: 'description', title: 'Caption / Note', type: 'string' }),
          ],
        },
      ],
    }),
    defineField({
      name: 'creativeFields',
      title: 'Creative Fields',
      type: 'array',
      group: 'details',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'tools',
      title: 'Tools Used',
      type: 'array',
      group: 'details',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'designDecisions',
      title: 'Design Notes & Decisions',
      type: 'array',
      group: 'details',
      of: [{ type: 'text', rows: 2 }],
      description: 'Document verified design decisions only (do not fabricate client metrics).',
    }),
    defineField({
      name: 'seoTitle',
      title: 'SEO Page Title',
      type: 'string',
      group: 'seo',
      validation: (Rule) => Rule.max(70),
    }),
    defineField({
      name: 'seoDescription',
      title: 'SEO Meta Description',
      type: 'text',
      rows: 2,
      group: 'seo',
      validation: (Rule) => Rule.max(165),
    }),
  ],
  orderings: [
    { title: 'Display Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
  ],
  preview: {
    select: {
      title: 'title',
      categories: 'categories',
      media: 'thumbnail',
      featured: 'featured',
    },
    prepare({ title, categories, media, featured }) {
      const catText = Array.isArray(categories) ? categories.join(' · ') : '';
      return {
        title: featured ? `★ ${title}` : title,
        subtitle: catText || 'Portfolio Project',
        media,
      };
    },
  },
});
