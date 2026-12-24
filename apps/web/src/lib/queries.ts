export const SITE_SETTINGS_QUERY = `*[_type == "siteSettings"][0]{
  brandName,
  legalEntity,
  cacNumber,
  location,
  "logoCobaltUrl": coalesce(logoCobalt.asset->url, ""),
  "logoWhiteUrl": coalesce(logoWhite.asset->url, ""),
  "faviconUrl": coalesce(favicon.asset->url, ""),
  accentToken,
  contactEmail,
  telegramNumber,
  telegramUrl,
  whatsappNumber,
  whatsappUrl,
  tiktokHandle,
  tiktokUrl,
  behanceUrl,
  studioUrl,
  navigation[]{label, href},
  footerTagline,
  footerLegalNote,
  seoDefaultTitle,
  seoDefaultDescription,
  "seoOgImageUrl": coalesce(seoOgImage.asset->url, "")
}`;

export const HOMEPAGE_QUERY = `*[_type == "homepage"][0]{
  seoTitle,
  seoDescription,
  sections[]{
    _key,
    sectionType,
    enabled,
    layoutVariant,
    eyebrow,
    heading,
    subheading,
    body,
    primaryCtaLabel,
    primaryCtaHref,
    secondaryCtaLabel,
    secondaryCtaHref,
    "featuredProjectSlugs": featuredProjects[]->slug.current,
    points[]{number, title, description},
    heroImages[]{
      "url": coalesce(asset->url, externalUrl),
      alt,
      caption,
      aspect,
      "sanityImage": @
    }
  }
}`;

export const PROJECTS_QUERY = `*[_type == "project"] | order(order asc, _createdAt desc){
  _id,
  title,
  "slug": slug.current,
  categories,
  summary,
  introduction,
  clientIndustry,
  projectObjective,
  creativeDirection,
  designProcess,
  deliverables,
  relatedServiceTitle,
  relatedServiceHref,
  publishedDate,
  tools,
  creativeFields,
  behanceUrl,
  featured,
  order,
  "thumbnail": {
    "url": coalesce(thumbnail.asset->url, thumbnailExternalUrl, coverImage.asset->url, coverExternalUrl),
    "alt": coalesce(thumbnail.alt, title),
    "sanityImage": thumbnail
  },
  "coverImage": {
    "url": coalesce(coverImage.asset->url, coverExternalUrl, thumbnail.asset->url, thumbnailExternalUrl),
    "alt": coalesce(coverImage.alt, title),
    "sanityImage": coverImage
  },
  gallery[]{
    "url": coalesce(asset->url, externalUrl),
    alt,
    caption,
    aspect,
    "sanityImage": @
  },
  videoEmbeds[]{title, embedUrl, description},
  designDecisions,
  seoTitle,
  seoDescription
}`;

export const SERVICES_QUERY = `*[_type == "service" && published != false] | order(order asc){
  _id,
  title,
  "slug": slug.current,
  category,
  shortSummary,
  description,
  deliverables,
  enquiryLabel,
  order,
  published,
  "image": select(
    defined(image.asset) || defined(imageExternalUrl) => {
      "url": coalesce(image.asset->url, imageExternalUrl),
      "alt": coalesce(image.alt, title),
      "sanityImage": image
    }
  )
}`;

export const PRICING_PACKAGES_QUERY = `*[_type == "pricingPackage" && published != false] | order(order asc){
  _id,
  name,
  "slug": slug.current,
  priceDisplay,
  billingPeriod,
  badge,
  recommended,
  postsSummary,
  storiesSummary,
  platformsSummary,
  description,
  features,
  notIncluded,
  howToRequest,
  ctaLabel,
  order,
  published
}`;

export const PRICING_SETTINGS_QUERY = `*[_type == "pricingSettings"][0]{
  sectionTitle,
  subtitle,
  oneTimeTitle,
  oneTimeSubtitle,
  oneTimeDisclaimer,
  oneTimeOffers[]{code, name, slug, startingPrice, serviceValue, summary, deliverables, idealFor},
  addOnsTitle,
  addOns[]{title, price},
  importantInfoTitle,
  importantNotes,
  ctaHeading,
  ctaText,
  ctaButtonLabel
}`;

export const TESTIMONIALS_QUERY = `*[_type == "testimonial" && published == true] | order(_createdAt desc){
  _id,
  clientName,
  roleOrCompany,
  quote,
  projectTitle,
  published
}`;

export const ABOUT_PAGE_QUERY = `*[_type == "aboutPage"][0]{
  eyebrow,
  headline,
  introduction,
  founderName,
  founderRole,
  founderBio,
  "founderPortrait": {
    "url": coalesce(founderPortrait.asset->url, founderPortraitExternalUrl),
    "alt": coalesce(founderPortrait.alt, founderName),
    "sanityImage": founderPortrait
  },
  incorporationNote,
  philosophyHeading,
  philosophyBody,
  approachHeading,
  approachPoints[]{title, description},
  edgeHeading,
  edgeBody,
  tools,
  experienceTimeline[]{period, role, organization},
  ctaHeading,
  ctaText,
  ctaButtonLabel
}`;
