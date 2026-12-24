import { defineField, defineType } from 'sanity';

export const pricingSettingsSchema = defineType({
  name: 'pricingSettings',
  title: 'Pricing Section & Add-Ons',
  type: 'document',
  fields: [
    defineField({
      name: 'sectionTitle',
      title: 'Section Title',
      type: 'string',
      initialValue: 'Social Media Management Packages',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subtitle',
      title: 'Section Subtitle',
      type: 'text',
      rows: 2,
      initialValue:
        'Structured monthly creative and account management for Nigerian and international businesses. No automatic billing or hidden subscriptions.',
    }),
    defineField({
      name: 'oneTimeTitle',
      title: 'One-Time Creative Projects Title',
      type: 'string',
      initialValue: 'One-Time Creative Projects',
    }),
    defineField({
      name: 'oneTimeSubtitle',
      title: 'One-Time Creative Projects Subtitle',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'oneTimeDisclaimer',
      title: 'Starting Price & Custom Quote Note',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'oneTimeOffers',
      title: 'One-Time Starting Offers',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'code', title: 'Code (A, B, C, D)', type: 'string' }),
            defineField({ name: 'name', title: 'Offer Name', type: 'string', validation: (R) => R.required() }),
            defineField({ name: 'slug', title: 'Slug', type: 'string' }),
            defineField({ name: 'startingPrice', title: 'Starting Price Display', type: 'string', validation: (R) => R.required() }),
            defineField({ name: 'serviceValue', title: 'Pre-filled Form Service', type: 'string' }),
            defineField({ name: 'summary', title: 'Summary', type: 'text', rows: 2 }),
            defineField({ name: 'deliverables', title: 'Deliverables', type: 'array', of: [{ type: 'string' }] }),
            defineField({ name: 'idealFor', title: 'Ideal For', type: 'string' }),
          ],
          preview: {
            select: { title: 'name', subtitle: 'startingPrice' },
          },
        },
      ],
    }),
    defineField({
      name: 'addOnsTitle',
      title: 'Add-Ons Heading',
      type: 'string',
      initialValue: 'Optional Add-Ons',
    }),
    defineField({
      name: 'addOns',
      title: 'Optional Add-Ons',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'title', title: 'Add-On Name', type: 'string', validation: (R) => R.required() }),
            defineField({ name: 'price', title: 'Price (in ₦)', type: 'string', validation: (R) => R.required() }),
          ],
          preview: {
            select: { title: 'title', subtitle: 'price' },
          },
        },
      ],
    }),
    defineField({
      name: 'importantInfoTitle',
      title: 'Important Information Heading',
      type: 'string',
      initialValue: 'Important Information',
    }),
    defineField({
      name: 'importantNotes',
      title: 'Important Information Items',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'ctaHeading',
      title: 'Bottom CTA Heading',
      type: 'string',
      initialValue: 'Ready to grow your brand?',
    }),
    defineField({
      name: 'ctaText',
      title: 'Bottom CTA Text',
      type: 'text',
      rows: 2,
      initialValue: 'Choose a CraneBoost package and let us handle your social media presence.',
    }),
    defineField({
      name: 'ctaButtonLabel',
      title: 'Bottom CTA Button Label',
      type: 'string',
      initialValue: 'Get Started',
    }),
  ],
  preview: {
    prepare() {
      return { title: 'Pricing Settings, Add-Ons & Terms', subtitle: 'Social Media Management Packages' };
    },
  },
});
