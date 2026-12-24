import { defineField, defineType } from 'sanity';

export const projectEnquirySchema = defineType({
  name: 'projectEnquiry',
  title: 'Project Enquiry',
  type: 'document',
  fields: [
    defineField({
      name: 'status',
      title: 'Lead Status',
      type: 'string',
      initialValue: 'new',
      options: {
        list: [
          { title: 'New Enquiry', value: 'new' },
          { title: 'Contacted', value: 'contacted' },
          { title: 'Quote Sent', value: 'quoted' },
          { title: 'Booked / Won', value: 'booked' },
          { title: 'Archived', value: 'archived' },
        ],
        layout: 'radio',
      },
    }),
    defineField({ name: 'submittedAt', title: 'Submitted At', type: 'datetime', readOnly: true }),
    defineField({ name: 'name', title: 'Full Name', type: 'string', validation: (R) => R.required() }),
    defineField({ name: 'businessName', title: 'Business / Brand Name', type: 'string' }),
    defineField({ name: 'email', title: 'Email Address', type: 'string' }),
    defineField({ name: 'whatsapp', title: 'WhatsApp Number', type: 'string' }),
    defineField({ name: 'service', title: 'Service Required', type: 'string' }),
    defineField({ name: 'selectedPackage', title: 'Selected Package / Offer', type: 'string' }),
    defineField({ name: 'budget', title: 'Estimated Budget', type: 'string' }),
    defineField({ name: 'timeline', title: 'Preferred Delivery Timeline', type: 'string' }),
    defineField({ name: 'referenceLinks', title: 'Reference Links (Optional)', type: 'text', rows: 2 }),
    defineField({ name: 'description', title: 'Project Description', type: 'text', rows: 5 }),
    defineField({ name: 'sourcePage', title: 'Source URL', type: 'string', readOnly: true }),
    defineField({ name: 'submissionId', title: 'Idempotency Reference ID', type: 'string', readOnly: true }),
    defineField({ name: 'internalNotes', title: 'Internal Studio Notes', type: 'text', rows: 3 }),
  ],
  orderings: [
    { title: 'Newest First', name: 'newestFirst', by: [{ field: 'submittedAt', direction: 'desc' }] },
  ],
  preview: {
    select: {
      name: 'name',
      business: 'businessName',
      service: 'service',
      pkg: 'selectedPackage',
      status: 'status',
    },
    prepare({ name, business, service, pkg, status }) {
      const badge = status === 'new' ? '● NEW ' : status ? `[${status.toUpperCase()}] ` : '';
      return {
        title: `${badge}${name || 'Lead'}${business ? ` — ${business}` : ''}`,
        subtitle: pkg || service || 'Project Enquiry',
      };
    },
  },
});
