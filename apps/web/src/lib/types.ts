export type PortfolioCategory =
  | 'Motion Graphics'
  | 'Social Media Designs'
  | 'Flyers and Advertising'
  | 'Brand Identity'
  | 'Campaign Design';

export type ApprovedAccentToken = 'cobalt' | 'navy' | 'deep-cobalt';

export interface MediaImage {
  url: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
  aspect?: 'square' | 'landscape' | 'portrait' | 'wide';
  sanityImage?: unknown;
}

export interface VideoEmbed {
  title: string;
  embedUrl: string;
  description?: string;
}

export interface ProjectItem {
  _id: string;
  title: string;
  slug: string;
  categories: PortfolioCategory[];
  summary: string;
  introduction: string;
  clientIndustry: string;
  projectObjective: string;
  creativeDirection: string;
  designProcess: string;
  deliverables: string[];
  relatedServiceTitle: string;
  relatedServiceHref: string;
  publishedDate: string;
  tools: string[];
  creativeFields: string[];
  behanceUrl: string;
  featured: boolean;
  order: number;
  thumbnail: MediaImage;
  coverImage: MediaImage;
  gallery: MediaImage[];
  videoEmbeds?: VideoEmbed[];
  designDecisions: string[];
  seoTitle?: string;
  seoDescription?: string;
}

export interface ServiceItem {
  _id: string;
  title: string;
  slug: string;
  category: string;
  shortSummary: string;
  description: string;
  deliverables: string[];
  enquiryLabel: string;
  order: number;
  published: boolean;
  image?: MediaImage;
}

export interface ServiceCategoryGroup {
  id: string;
  code: string;
  number: string;
  title: string;
  headline: string;
  description: string;
  deliverables: string[];
  intendedAudience: string;
  portfolioPreview: {
    projectSlug: string;
    projectTitle: string;
    caption: string;
    imageUrl: string;
    imageAlt: string;
  };
  ctaLabel: string;
  ctaHref: string;
  relatedServiceSlugs: string[];
}

export interface PricingPackage {
  _id: string;
  name: string;
  slug: string;
  priceDisplay: string;
  billingPeriod: string;
  badge?: string;
  recommended: boolean;
  postsSummary?: string;
  storiesSummary?: string;
  platformsSummary?: string;
  description: string;
  features: string[];
  notIncluded?: string[];
  howToRequest?: string;
  ctaLabel: string;
  order: number;
  published: boolean;
}

export interface OneTimeOffer {
  code: string;
  name: string;
  slug: string;
  startingPrice: string;
  serviceValue: string;
  summary: string;
  deliverables: string[];
  idealFor: string;
}

export interface PricingAddOn {
  title: string;
  price: string;
}

export interface PricingSettings {
  sectionTitle: string;
  subtitle: string;
  oneTimeTitle?: string;
  oneTimeSubtitle?: string;
  oneTimeDisclaimer?: string;
  oneTimeOffers?: OneTimeOffer[];
  addOnsTitle: string;
  addOns: PricingAddOn[];
  importantInfoTitle: string;
  importantNotes: string[];
  ctaHeading: string;
  ctaText: string;
  ctaButtonLabel: string;
}

export interface TestimonialItem {
  _id: string;
  clientName: string;
  roleOrCompany: string;
  quote: string;
  projectTitle?: string;
  published: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteSettings {
  brandName: string;
  legalEntity: string;
  cacNumber: string;
  location: string;
  logoCobaltUrl: string;
  logoWhiteUrl: string;
  faviconUrl: string;
  accentToken: ApprovedAccentToken;
  contactEmail: string;
  telegramNumber: string;
  telegramUrl: string;
  whatsappNumber?: string;
  whatsappUrl?: string;
  tiktokHandle: string;
  tiktokUrl: string;
  behanceUrl: string;
  studioUrl: string;
  navigation: NavItem[];
  footerTagline: string;
  footerLegalNote: string;
  seoDefaultTitle: string;
  seoDefaultDescription: string;
  seoOgImageUrl: string;
}

export interface HomepageSection {
  _key: string;
  sectionType:
    | 'hero'
    | 'selectedWork'
    | 'whatWeDo'
    | 'whyCraneBoost'
    | 'ourApproach'
    | 'featuredProjects'
    | 'pricing'
    | 'oneTimeProjects'
    | 'trustClarity'
    | 'testimonials'
    | 'enquiryCta';
  enabled: boolean;
  layoutVariant?: 'editorial' | 'split' | 'dark' | 'minimal';
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  body?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  featuredProjectSlugs?: string[];
  points?: Array<{
    number?: string;
    title: string;
    description: string;
  }>;
  heroImages?: MediaImage[];
}

export interface HomepageData {
  seoTitle?: string;
  seoDescription?: string;
  sections: HomepageSection[];
}

export interface AboutPageData {
  eyebrow: string;
  headline: string;
  introduction: string;
  founderName: string;
  founderRole: string;
  founderBio: string;
  founderPortrait: MediaImage;
  incorporationNote: string;
  philosophyHeading: string;
  philosophyBody: string;
  approachHeading: string;
  approachPoints: Array<{ title: string; description: string }>;
  edgeHeading: string;
  edgeBody: string;
  tools: string[];
  experienceTimeline: Array<{ period: string; role: string; organization: string }>;
  ctaHeading: string;
  ctaText: string;
  ctaButtonLabel: string;
}
