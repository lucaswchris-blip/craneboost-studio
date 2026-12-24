import { defineField, defineType } from 'sanity';

const SECTION_TYPES = [
  { title: 'Hero Section', value: 'hero' },
  { title: 'What We Do (3 Agency Service Categories)', value: 'whatWeDo' },
  { title: 'Selected Portfolio Projects', value: 'selectedWork' },
  { title: 'Why Choose CraneBoost', value: 'whyCraneBoost' },
  { title: 'Our Creative Process (4 Steps)', value: 'ourApproach' },
  { title: 'Featured Studio Spotlight', value: 'featuredProjects' },
  { title: 'Monthly Social Media Management Packages', value: 'pricing' },
  { title: 'One-Time Creative Projects', value: 'oneTimeProjects' },
  { title: 'Trust & Clarity (Working With Us)', value: 'trustClarity' },
  { title: 'Verified Client Testimonials', value: 'testimonials' },
  { title: 'Client Enquiry CTA Banner', value: 'enquiryCta' },
];

export const homepageSchema = defineType({
  name: 'homepage',
  title: 'Homepage Content & Sections',
  type: 'document',
  fields: [
    defineField({
      name: 'seoTitle',
      title: 'Homepage SEO Title',
      type: 'string',
      validation: (Rule) => Rule.max(70),
    }),
    defineField({
      name: 'seoDescription',
      title: 'Homepage SEO Meta Description',
      type: 'text',
      rows: 2,
      validation: (Rule) => Rule.max(165),
    }),
    defineField({
      name: 'sections',
      title: 'Homepage Sections (Drag to Reorder)',
      description:
        'Reorder sections by dragging, show or hide any section with its toggle, edit headings and copy, select featured projects, or switch between approved CraneBoost layouts.',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'homepageSection',
          title: 'Homepage Section',
          fields: [
            defineField({
              name: 'sectionType',
              title: 'Section Type',
              type: 'string',
              options: { list: SECTION_TYPES },
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'enabled',
              title: 'Show Section on Live Website',
              type: 'boolean',
              initialValue: true,
            }),
            defineField({
              name: 'layoutVariant',
              title: 'Approved Layout Style',
              type: 'string',
              initialValue: 'editorial',
              options: {
                list: [
                  { title: 'Editorial (Light / Signature)', value: 'editorial' },
                  { title: 'Split Composition', value: 'split' },
                  { title: 'Minimal Neutral', value: 'minimal' },
                  { title: 'Midnight Navy (High Contrast)', value: 'dark' },
                ],
              },
            }),
            defineField({ name: 'eyebrow', title: 'Eyebrow Label', type: 'string' }),
            defineField({ name: 'heading', title: 'Main Heading', type: 'string' }),
            defineField({ name: 'subheading', title: 'Supporting Description', type: 'text', rows: 3 }),
            defineField({ name: 'body', title: 'Extended Body Copy (Optional)', type: 'text', rows: 4 }),
            defineField({ name: 'primaryCtaLabel', title: 'Primary Button Label', type: 'string' }),
            defineField({ name: 'primaryCtaHref', title: 'Primary Button Destination', type: 'string' }),
            defineField({ name: 'secondaryCtaLabel', title: 'Secondary Button Label', type: 'string' }),
            defineField({ name: 'secondaryCtaHref', title: 'Secondary Button Destination', type: 'string' }),
            defineField({
              name: 'featuredProjects',
              title: 'Selected Portfolio Projects (for Work / Spotlight sections)',
              type: 'array',
              of: [{ type: 'reference', to: [{ type: 'project' }] }],
            }),
            defineField({
              name: 'heroImages',
              title: 'Hero Showcase Images (for Hero section)',
              type: 'array',
              of: [
                {
                  type: 'image',
                  options: { hotspot: true },
                  fields: [
                    defineField({ name: 'alt', title: 'Alt Text', type: 'string' }),
                    defineField({ name: 'caption', title: 'Label', type: 'string' }),
                    defineField({ name: 'externalUrl', title: 'Fallback External URL', type: 'url' }),
                  ],
                },
              ],
            }),
            defineField({
              name: 'points',
              title: 'Structured Pillars / Steps (for Why CraneBoost or Our Approach)',
              type: 'array',
              of: [
                {
                  type: 'object',
                  fields: [
                    defineField({ name: 'number', title: 'Step Number (e.g. 01)', type: 'string' }),
                    defineField({ name: 'title', title: 'Title', type: 'string', validation: (R) => R.required() }),
                    defineField({ name: 'description', title: 'Description', type: 'text', rows: 2 }),
                  ],
                  preview: {
                    select: { title: 'title', subtitle: 'number' },
                  },
                },
              ],
            }),
          ],
          preview: {
            select: {
              type: 'sectionType',
              heading: 'heading',
              enabled: 'enabled',
              variant: 'layoutVariant',
            },
            prepare({ type, heading, enabled, variant }) {
              const label = SECTION_TYPES.find((t) => t.value === type)?.title || type;
              return {
                title: `${enabled === false ? '[Hidden] ' : ''}${label}`,
                subtitle: heading ? `${heading} · (${variant || 'editorial'})` : variant || 'editorial',
              };
            },
          },
        },
      ],
    }),
  ],
  preview: {
    prepare() {
      return { title: 'Homepage Sections Builder', subtitle: 'Show, hide, reorder & edit homepage sections' };
    },
  },
});
