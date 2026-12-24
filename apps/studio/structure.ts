import type { StructureResolver } from 'sanity/structure';

const SINGLETON_TYPES = new Set(['siteSettings', 'homepage', 'aboutPage', 'pricingSettings']);

export const structure: StructureResolver = (S) =>
  S.list()
    .title('CraneBoost Studio CMS')
    .items([
      S.documentTypeListItem('projectEnquiry').title('Project Enquiries (Inbox)'),
      S.divider(),
      S.listItem()
        .title('Homepage Builder')
        .id('homepage')
        .child(S.document().schemaType('homepage').documentId('homepage').title('Homepage Content & Sections')),
      S.listItem()
        .title('Global Website Settings')
        .id('siteSettings')
        .child(S.document().schemaType('siteSettings').documentId('siteSettings').title('Global Website Settings')),
      S.listItem()
        .title('About CraneBoost Page')
        .id('aboutPage')
        .child(S.document().schemaType('aboutPage').documentId('aboutPage').title('About CraneBoost Page')),
      S.listItem()
        .title('Pricing, One-Time Offers & Terms')
        .id('pricingSettings')
        .child(
          S.document()
            .schemaType('pricingSettings')
            .documentId('pricingSettings')
            .title('Pricing Section, One-Time Projects, Add-Ons & Terms'),
        ),
      S.divider(),
      S.documentTypeListItem('project').title('Portfolio Projects'),
      S.documentTypeListItem('service').title('Services'),
      S.documentTypeListItem('pricingPackage').title('Monthly Packages (₦)'),
      S.documentTypeListItem('testimonial').title('Verified Testimonials'),
      ...S.documentTypeListItems().filter((item) => {
        const id = item.getId();
        return (
          id &&
          !SINGLETON_TYPES.has(id) &&
          !['projectEnquiry', 'project', 'service', 'pricingPackage', 'testimonial'].includes(id)
        );
      }),
    ]);
