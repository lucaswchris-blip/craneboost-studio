import { aboutPageSchema } from './aboutPage';
import { homepageSchema } from './homepage';
import { pricingPackageSchema } from './pricingPackage';
import { pricingSettingsSchema } from './pricingSettings';
import { projectSchema } from './project';
import { projectEnquirySchema } from './projectEnquiry';
import { serviceSchema } from './service';
import { siteSettingsSchema } from './siteSettings';
import { testimonialSchema } from './testimonial';

export const schemaTypes = [
  projectEnquirySchema,
  siteSettingsSchema,
  homepageSchema,
  aboutPageSchema,
  pricingSettingsSchema,
  projectSchema,
  serviceSchema,
  pricingPackageSchema,
  testimonialSchema,
];
