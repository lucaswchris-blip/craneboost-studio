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
    // Always query Sanity's live API during static builds & draft previews so
    // webhook-triggered rebuilds never read stale apicdn cache after Publish.
    // Images still load from Sanity's global Image CDN (cdn.sanity.io).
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
          .auto('format')
          .quality(85)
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
  return {
    ...FALLBACK_SITE_SETTINGS,
    ...cms,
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

export async function getProjects(options?: { preview?: boolean; token?: string }): Promise<ProjectItem[]> {
  const cms = await fetchFromSanity<ProjectItem[]>(PROJECTS_QUERY, FALLBACK_PROJECTS, options);
  return cms.map((p) => ({
    ...p,
    thumbnail: {
      ...p.thumbnail,
      url: getOptimizedImageUrl(p.thumbnail, 1200) || p.thumbnail?.url || '',
    },
    coverImage: {
      ...p.coverImage,
      url: getOptimizedImageUrl(p.coverImage, 1600) || p.coverImage?.url || '',
    },
    gallery: (p.gallery || []).map((img) => ({
      ...img,
      url: getOptimizedImageUrl(img, 1600) || img.url || '',
    })),
  }));
}

export async function getServices(options?: { preview?: boolean; token?: string }): Promise<ServiceItem[]> {
  return fetchFromSanity<ServiceItem[]>(SERVICES_QUERY, FALLBACK_SERVICES, options);
}

export async function getPricingPackages(options?: {
  preview?: boolean;
  token?: string;
}): Promise<PricingPackage[]> {
  return fetchFromSanity<PricingPackage[]>(PRICING_PACKAGES_QUERY, FALLBACK_PRICING_PACKAGES, options);
}

export async function getPricingSettings(options?: {
  preview?: boolean;
  token?: string;
}): Promise<PricingSettings> {
  const cms = await fetchFromSanity<Partial<PricingSettings>>(PRICING_SETTINGS_QUERY, {}, options);
  return {
    ...FALLBACK_PRICING_SETTINGS,
    ...cms,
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
            url: getOptimizedImageUrl(cms.founderPortrait, 1400) || cms.founderPortrait.url,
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
