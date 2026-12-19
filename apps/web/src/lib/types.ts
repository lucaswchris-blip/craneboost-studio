export type PortfolioCategory =
  | 'Brand Identity'
  | 'Social Media Design'
  | 'Advertising Design'
  | 'Motion Graphics'
  | 'Digital Campaigns'
  | 'Creative Direction';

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

export interface PricingPackage {
  _id: string;
  name: string;
  slug: string;
  priceDisplay: string;
  billingPeriod: string;
  badge?: string;
  recommended: boolean;
  description: string;
  features: string[];
  ctaLabel: string;
  order: number;
  published: boolean;
}

export interface PricingAddOn {
  title: string;
  price: string;
}

export interface PricingSettings {
  sectionTitle: string;
  subtitle: string;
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
