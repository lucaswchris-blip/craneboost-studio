import { defineField, defineType } from 'sanity';

export const aboutPageSchema = defineType({
  name: 'aboutPage',
  title: 'About CraneBoost Page',
  type: 'document',
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'About CraneBoost' }),
    defineField({ name: 'headline', title: 'Headline', type: 'string', validation: (R) => R.required() }),
    defineField({ name: 'introduction', title: 'Brand Introduction', type: 'text', rows: 4 }),
    defineField({ name: 'founderName', title: 'Founder Name', type: 'string', initialValue: 'Favour Ajayi' }),
    defineField({ name: 'founderRole', title: 'Founder Title', type: 'string' }),
    defineField({ name: 'founderBio', title: 'Founder Bio', type: 'text', rows: 4 }),
    defineField({
      name: 'founderPortrait',
      title: 'Founder Portrait / Studio Presentation Image',
      type: 'image',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Alt Text', type: 'string' })],
    }),
    defineField({ name: 'founderPortraitExternalUrl', title: 'Fallback Portrait External URL', type: 'url' }),
    defineField({ name: 'incorporationNote', title: 'Corporate Registration Note', type: 'text', rows: 2 }),
    defineField({ name: 'philosophyHeading', title: 'Creative Philosophy Heading', type: 'string' }),
    defineField({ name: 'philosophyBody', title: 'Creative Philosophy Body', type: 'text', rows: 4 }),
    defineField({ name: 'approachHeading', title: 'Approach Heading', type: 'string' }),
    defineField({
      name: 'approachPoints',
      title: 'Approach Pillars',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'title', title: 'Title', type: 'string' }),
            defineField({ name: 'description', title: 'Description', type: 'text', rows: 2 }),
          ],
        },
      ],
    }),
    defineField({ name: 'edgeHeading', title: 'What Makes CraneBoost Different Heading', type: 'string' }),
    defineField({ name: 'edgeBody', title: 'What Makes CraneBoost Different Body', type: 'text', rows: 4 }),
    defineField({ name: 'tools', title: 'Studio Tools', type: 'array', of: [{ type: 'string' }] }),
    defineField({
      name: 'experienceTimeline',
      title: 'Verified Work History',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'period', title: 'Years', type: 'string' }),
            defineField({ name: 'role', title: 'Role', type: 'string' }),
            defineField({ name: 'organization', title: 'Organization', type: 'string' }),
          ],
        },
      ],
    }),
    defineField({ name: 'ctaHeading', title: 'Closing CTA Heading', type: 'string' }),
    defineField({ name: 'ctaText', title: 'Closing CTA Description', type: 'text', rows: 2 }),
    defineField({ name: 'ctaButtonLabel', title: 'Closing CTA Button Label', type: 'string' }),
  ],
  preview: {
    prepare() {
      return { title: 'About CraneBoost Page', subtitle: 'Founder, philosophy, credentials & tools' };
    },
  },
});
