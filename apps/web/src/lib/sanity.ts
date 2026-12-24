import { createClient, type SanityClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';
import {
  ABOUT_PAGE_QUERY,
  HOMEPAGE_QUERY,
  PRICING_PACKAGES_QUERY,
  PRICING_SETTINGS_QUERY,
  PROJECTS_QUERY,
  SERVICES_QUERY,
  SITE_SETTINGS_QUERY,
  TESTIMONIALS_QUERY,
} from './queries';
import {
  FALLBACK_ABOUT_PAGE,
  FALLBACK_HOMEPAGE,
  FALLBACK_PRICING_PACKAGES,
  FALLBACK_PRICING_SETTINGS,
  FALLBACK_PROJECTS,
  FALLBACK_SERVICES,
  FALLBACK_SITE_SETTINGS,
  FALLBACK_TESTIMONIALS,
} from './fallbackData';
import type {
  AboutPageData,
  ApprovedAccentToken,
  HomepageData,
  PortfolioCategory,
  PricingPackage,
  PricingSettings,
  ProjectItem,
  ServiceItem,
  SiteSettings,
  TestimonialItem,
} from './types';

const PROJECT_ID = import.meta.env.PUBLIC_SANITY_PROJECT_ID || '';
const DATASET = import.meta.env.PUBLIC_SANITY_DATASET || 'production';
const API_VERSION = import.meta.env.PUBLIC_SANITY_API_VERSION || '2025-03-01';

const CATEGORY_NORMALIZATION: Record<string, PortfolioCategory> = {
  'Motion Graphics': 'Motion Graphics',
  'Social Media Designs': 'Social Media Designs',
  'Social Media Design': 'Social Media Designs',
  'Flyers and Advertising': 'Flyers and Advertising',
  'Advertising Design': 'Flyers and Advertising',
  'Brand Identity': 'Brand Identity',
  'Campaign Design': 'Campaign Design',
  'Digital Campaigns': 'Campaign Design',
  'Creative Direction': 'Campaign Design',
};

function normalizeCategories(raw: string[] | undefined, fallback: PortfolioCategory[]): PortfolioCategory[] {
  if (!Array.isArray(raw) || raw.length === 0) return fallback;
  const mapped = raw
    .map((c) => CATEGORY_NORMALIZATION[c])
    .filter((c): c is PortfolioCategory => Boolean(c));
  const unique = Array.from(new Set(mapped));
  return unique.length > 0 ? unique : fallback;
}

export function isSanityConfigured(): boolean {
  return Boolean(PROJECT_ID && PROJECT_ID !== 'your_sanity_project_id' && /^[a-z0-9-]+$/.test(PROJECT_ID));
}

export function getSanityClient(options?: { preview?: boolean; token?: string }): SanityClient | null {
  if (!isSanityConfigured()) return null;
  const usePreview = Boolean(options?.preview && options?.token);
  return createClient({
    projectId: PROJECT_ID,
    dataset: DATASET,
    apiVersion: API_VERSION,
    useCdn: false,
    perspective: usePreview ? 'previewDrafts' : 'published',
    token: usePreview ? options?.token : undefined,
  });
}

export function getOptimizedImageUrl(
  image: { url?: string; sanityImage?: unknown } | undefined,
  width = 1400,
): string {
  if (!image) return '';
  if (image.sanityImage && isSanityConfigured()) {
    const client = getSanityClient();
    if (client) {
      try {
        const builder = imageUrlBuilder(client);
        return builder
          .image(image.sanityImage as Record<string, unknown>)
          .width(width)
          .fit('max')
          .auto('format')
          .quality(92)
          .url();
      } catch {
        // Fallback to direct URL if sanityImage lacks asset reference
      }
    }
  }
  return image.url || '';
}

export const APPROVED_ACCENT_MAP: Record<
  ApprovedAccentToken,
  { primary: string; hover: string }
> = {
  cobalt: { primary: '#004aad', hover: '#003a8c' },
  'deep-cobalt': { primary: '#003a8c', hover: '#03245a' },
  navy: { primary: '#03245a', hover: '#001c43' },
};

async function fetchFromSanity<T>(
  query: string,
  fallback: T,
  options?: { preview?: boolean; token?: string },
): Promise<T> {
  const client = getSanityClient(options);
  if (!client) return fallback;
  try {
    const data = await client.fetch<T | null>(query);
    if (!data) return fallback;
    if (Array.isArray(data) && data.length === 0) return fallback;
    return data;
  } catch (err) {
    console.warn('[Sanity] Falling back to verified content snapshot:', err instanceof Error ? err.message : err);
    return fallback;
  }
}

export async function getSiteSettings(options?: { preview?: boolean; token?: string }): Promise<SiteSettings> {
  const cms = await fetchFromSanity<Partial<SiteSettings>>(SITE_SETTINGS_QUERY, {}, options);
  // Protect against previously expired craneboost.com domain email if CMS still holds it
  const resolvedEmail =
    import.meta.env.PUBLIC_CONTACT_EMAIL ||
    (cms.contactEmail && cms.contactEmail.toLowerCase() !== 'info@craneboost.com'
      ? cms.contactEmail
      : FALLBACK_SITE_SETTINGS.contactEmail);

  return {
    ...FALLBACK_SITE_SETTINGS,
    ...cms,
    contactEmail: resolvedEmail,
    whatsappNumber: cms.whatsappNumber || FALLBACK_SITE_SETTINGS.whatsappNumber,
    whatsappUrl: cms.whatsappUrl || FALLBACK_SITE_SETTINGS.whatsappUrl,
    logoCobaltUrl: cms.logoCobaltUrl || FALLBACK_SITE_SETTINGS.logoCobaltUrl,
    logoWhiteUrl: cms.logoWhiteUrl || FALLBACK_SITE_SETTINGS.logoWhiteUrl,
    faviconUrl: cms.faviconUrl || FALLBACK_SITE_SETTINGS.faviconUrl,
    seoOgImageUrl: cms.seoOgImageUrl || FALLBACK_SITE_SETTINGS.seoOgImageUrl,
    navigation:
      cms.navigation && cms.navigation.length > 0 ? cms.navigation : FALLBACK_SITE_SETTINGS.navigation,
    accentToken:
      cms.accentToken && cms.accentToken in APPROVED_ACCENT_MAP
        ? cms.accentToken
        : FALLBACK_SITE_SETTINGS.accentToken,
  };
}

export async function getHomepageData(options?: { preview?: boolean; token?: string }): Promise<HomepageData> {
  const cms = await fetchFromSanity<Partial<HomepageData>>(HOMEPAGE_QUERY, {}, options);
  return {
    ...FALLBACK_HOMEPAGE,
    ...cms,
    sections: cms.sections && cms.sections.length > 0 ? cms.sections : FALLBACK_HOMEPAGE.sections,
  };
}

const SERVICE_HREF_NORMALIZATION: Record<string, string> = {
  '/services#category-motion': '/services#motion-and-advertising',
  '/services#category-social-design': '/services#social-media-design',
  '/services#category-social-management': '/services#social-media-management',
};

function normalizeServiceHref(raw: string | undefined, fallback: string): string {
  if (!raw) return fallback;
  return SERVICE_HREF_NORMALIZATION[raw] || raw;
}

export async function getProjects(options?: { preview?: boolean; token?: string }): Promise<ProjectItem[]> {
  const cms = await fetchFromSanity<Partial<ProjectItem>[]>(PROJECTS_QUERY, FALLBACK_PROJECTS, options);
  return cms.map((raw) => {
    const fallbackMatch = FALLBACK_PROJECTS.find((fp) => fp.slug === raw.slug || fp._id === raw._id);
    const base = fallbackMatch || FALLBACK_PROJECTS[0];
    return {
      ...base,
      ...raw,
      categories: normalizeCategories(raw.categories as string[] | undefined, base.categories),
      clientIndustry: raw.clientIndustry || base.clientIndustry,
      projectObjective: raw.projectObjective || base.projectObjective,
      creativeDirection: raw.creativeDirection || base.creativeDirection,
      designProcess: raw.designProcess || base.designProcess,
      deliverables:
        raw.deliverables && raw.deliverables.length > 0 ? raw.deliverables : base.deliverables,
      relatedServiceTitle: raw.relatedServiceTitle || base.relatedServiceTitle,
      relatedServiceHref: normalizeServiceHref(raw.relatedServiceHref, base.relatedServiceHref),
      thumbnail: {
        ...(raw.thumbnail || base.thumbnail),
        url: getOptimizedImageUrl(raw.thumbnail, 1200) || raw.thumbnail?.url || base.thumbnail.url,
      },
      coverImage: {
        ...(raw.coverImage || base.coverImage),
        url: getOptimizedImageUrl(raw.coverImage, 1600) || raw.coverImage?.url || base.coverImage.url,
      },
      gallery: (raw.gallery || base.gallery || []).map((img) => ({
        ...img,
        url: getOptimizedImageUrl(img, 1600) || img.url || '',
      })),
      designDecisions:
        raw.designDecisions && raw.designDecisions.length > 0
          ? raw.designDecisions
          : base.designDecisions,
    };
  });
}

export async function getServices(options?: { preview?: boolean; token?: string }): Promise<ServiceItem[]> {
  return fetchFromSanity<ServiceItem[]>(SERVICES_QUERY, FALLBACK_SERVICES, options);
}

export async function getPricingPackages(options?: {
  preview?: boolean;
  token?: string;
}): Promise<PricingPackage[]> {
  const cms = await fetchFromSanity<Partial<PricingPackage>[]>(
    PRICING_PACKAGES_QUERY,
    FALLBACK_PRICING_PACKAGES,
    options,
  );
  return cms.map((pkg, idx) => {
    const fb =
      FALLBACK_PRICING_PACKAGES.find(
        (f) => f._id === pkg._id || f.slug === pkg.slug || f.order === pkg.order,
      ) || FALLBACK_PRICING_PACKAGES[idx] || FALLBACK_PRICING_PACKAGES[0];
    return {
      ...fb,
      ...pkg,
      postsSummary: pkg.postsSummary || fb.postsSummary,
      storiesSummary: pkg.storiesSummary || fb.storiesSummary,
      platformsSummary: pkg.platformsSummary || fb.platformsSummary,
      notIncluded: pkg.notIncluded && pkg.notIncluded.length > 0 ? pkg.notIncluded : fb.notIncluded,
      howToRequest: pkg.howToRequest || fb.howToRequest,
      features: pkg.features && pkg.features.length > 0 ? pkg.features : fb.features,
    };
  });
}

export async function getPricingSettings(options?: {
  preview?: boolean;
  token?: string;
}): Promise<PricingSettings> {
  const cms = await fetchFromSanity<Partial<PricingSettings>>(PRICING_SETTINGS_QUERY, {}, options);
  const fallbackOffers = FALLBACK_PRICING_SETTINGS.oneTimeOffers || [];
  const rawOffers =
    cms.oneTimeOffers && cms.oneTimeOffers.length > 0
      ? cms.oneTimeOffers.map((offer, idx) => {
          const fb =
            fallbackOffers.find(
              (f) => f.code === offer.code || f.slug === offer.slug,
            ) || fallbackOffers[idx] || fallbackOffers[0];
          return {
            ...fb,
            ...offer,
            code: offer.code || fb?.code || '',
            name: offer.name || fb?.name || '',
            slug: offer.slug || fb?.slug || '',
            startingPrice: offer.startingPrice || fb?.startingPrice || '',
            serviceValue: offer.serviceValue || fb?.serviceValue || 'Other',
            summary: offer.summary || fb?.summary || '',
            deliverables:
              offer.deliverables && offer.deliverables.length > 0
                ? offer.deliverables
                : fb?.deliverables || [],
            idealFor: offer.idealFor || fb?.idealFor || '',
          };
        })
      : fallbackOffers;

  return {
    ...FALLBACK_PRICING_SETTINGS,
    ...cms,
    oneTimeTitle: cms.oneTimeTitle || FALLBACK_PRICING_SETTINGS.oneTimeTitle,
    oneTimeSubtitle: cms.oneTimeSubtitle || FALLBACK_PRICING_SETTINGS.oneTimeSubtitle,
    oneTimeDisclaimer: cms.oneTimeDisclaimer || FALLBACK_PRICING_SETTINGS.oneTimeDisclaimer,
    oneTimeOffers: rawOffers,
    addOns: cms.addOns && cms.addOns.length > 0 ? cms.addOns : FALLBACK_PRICING_SETTINGS.addOns,
    importantNotes:
      cms.importantNotes && cms.importantNotes.length > 0
        ? cms.importantNotes
        : FALLBACK_PRICING_SETTINGS.importantNotes,
  };
}

export async function getTestimonials(options?: {
  preview?: boolean;
  token?: string;
}): Promise<TestimonialItem[]> {
  const client = getSanityClient(options);
  if (!client) return FALLBACK_TESTIMONIALS;
  try {
    const data = await client.fetch<TestimonialItem[]>(TESTIMONIALS_QUERY);
    return Array.isArray(data) ? data : [];
  } catch {
    return FALLBACK_TESTIMONIALS;
  }
}

export async function getAboutPageData(options?: {
  preview?: boolean;
  token?: string;
}): Promise<AboutPageData> {
  const cms = await fetchFromSanity<Partial<AboutPageData>>(ABOUT_PAGE_QUERY, {}, options);
  return {
    ...FALLBACK_ABOUT_PAGE,
    ...cms,
    founderPortrait:
      cms.founderPortrait?.url
        ? {
            ...cms.founderPortrait,
            url: getOptimizedImageUrl(cms.founderPortrait, 1800) || cms.founderPortrait.url,
          }
        : FALLBACK_ABOUT_PAGE.founderPortrait,
    approachPoints:
      cms.approachPoints && cms.approachPoints.length > 0
        ? cms.approachPoints
        : FALLBACK_ABOUT_PAGE.approachPoints,
    tools: cms.tools && cms.tools.length > 0 ? cms.tools : FALLBACK_ABOUT_PAGE.tools,
    experienceTimeline:
      cms.experienceTimeline && cms.experienceTimeline.length > 0
        ? cms.experienceTimeline
        : FALLBACK_ABOUT_PAGE.experienceTimeline,
  };
}
