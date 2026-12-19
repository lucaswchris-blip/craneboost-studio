import type { StructureResolver } from 'sanity/structure';

const SINGLETON_TYPES = new Set(['siteSettings', 'homepage', 'aboutPage', 'pricingSettings']);

export const structure: StructureResolver = (S) =>
  S.list()
    .title('CraneBoost CMS')
    .items([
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
        .title('Pricing Add-Ons & Terms')
        .id('pricingSettings')
        .child(
          S.document()
            .schemaType('pricingSettings')
            .documentId('pricingSettings')
            .title('Pricing Section, Add-Ons & Terms'),
        ),
      S.divider(),
      S.documentTypeListItem('project').title('Portfolio Projects'),
      S.documentTypeListItem('service').title('Services'),
      S.documentTypeListItem('pricingPackage').title('Social Media Packages (₦)'),
      S.documentTypeListItem('testimonial').title('Verified Testimonials'),
      ...S.documentTypeListItems().filter((item) => {
        const id = item.getId();
        return (
          id &&
          !SINGLETON_TYPES.has(id) &&
          !['project', 'service', 'pricingPackage', 'testimonial'].includes(id)
        );
      }),
    ]);
