import { defineField, defineType } from 'sanity';

export const pricingPackageSchema = defineType({
  name: 'pricingPackage',
  title: 'Social Media Package',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Package Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'priceDisplay',
      title: 'Price (in ₦)',
      type: 'string',
      description: 'Example: ₦90,000',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'billingPeriod',
      title: 'Billing Period',
      type: 'string',
      initialValue: '/month',
    }),
    defineField({
      name: 'recommended',
      title: 'Highlight as Recommended',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'badge',
      title: 'Highlight Badge Label',
      type: 'string',
      description: 'Example: Recommended',
    }),
    defineField({
      name: 'description',
      title: 'Short Package Description',
      type: 'text',
      rows: 2,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'features',
      title: 'Included Features',
      type: 'array',
      of: [{ type: 'string' }],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'ctaLabel',
      title: 'Button Text',
      type: 'string',
      initialValue: 'Get Started',
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      initialValue: 1,
    }),
    defineField({
      name: 'published',
      title: 'Published',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  orderings: [
    { title: 'Display Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'name', price: 'priceDisplay', period: 'billingPeriod', rec: 'recommended' },
    prepare({ title, price, period, rec }) {
      return {
        title: rec ? `★ ${title} (Recommended)` : title,
        subtitle: `${price}${period || ''}`,
      };
    },
  },
});
