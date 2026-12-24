import type { ServiceCategoryGroup } from '../lib/types';

/**
 * THREE-CATEGORY AGENCY SERVICE ARCHITECTURE — CraneBoost Studio
 * Direct, plain-English descriptions telling clients exactly what they get.
 */
export const SERVICE_CATEGORIES: ServiceCategoryGroup[] = [
  {
    id: 'motion-and-advertising',
    code: 'Category A',
    number: '01',
    title: 'Motion and Advertising',
    headline: 'Animated videos and motion graphics that capture attention fast.',
    description:
      'We create promotional motion graphics, product animations, and short video adverts that explain your offer clearly and stop people from scrolling past.',
    deliverables: [
      'Promotional motion graphics',
      'Animated advertisements',
      'Product animations',
      'Short-form video adverts',
      'Logo animations',
      'Social media video content',
      'Campaign animations',
    ],
    intendedAudience: 'Businesses running product launches, sales promotions, or paid social ads.',
    portfolioPreview: {
      projectSlug: 'video-animations',
      projectTitle: 'Video & Animations',
      caption: '2D brand animations, motion reels, and short-form video edits.',
      imageUrl: 'https://mir-s3-cdn-cf.behance.net/projects/808/443380250164129.Y3JvcCw4MDgsNjMyLDAsMA.jpg',
      imageAlt: 'CraneBoost Studio Video and Animations motion graphics portfolio preview',
    },
    ctaLabel: 'Get a Quote',
    ctaHref: '/contact?service=Motion%20Graphics',
    relatedServiceSlugs: ['motion-graphics', 'advertising-creatives'],
  },
  {
    id: 'social-media-design',
    code: 'Category B',
    number: '02',
    title: 'Social Media Design',
    headline: 'Clean flyers, carousels, and brand visuals that build instant trust.',
    description:
      'We design sharp social graphics, promotional flyers, and brand identity assets so your business looks credible on every screen.',
    deliverables: [
      'Social media graphics',
      'Instagram carousels',
      'Promotional flyers',
      'Product graphics',
      'Campaign designs',
      'Brand consistency & identity collateral',
      'Social media content creation',
    ],
    intendedAudience: 'Nigerian SMEs, personal brands, retail stores, and international clients.',
    portfolioPreview: {
      projectSlug: 'brand-identity-designs',
      projectTitle: 'Brand Identity Designs',
      caption: 'Cohesive social media graphics and promotional flyer series.',
      imageUrl: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/94112f250097091.6a16e87cee91e.jpg',
      imageAlt: 'CraneBoost Studio social media design campaign preview',
    },
    ctaLabel: 'Get a Quote',
    ctaHref: '/contact?service=Social%20Media%20Design',
    relatedServiceSlugs: ['graphic-design', 'content-creation', 'brand-identity-design'],
  },
  {
    id: 'social-media-management',
    code: 'Category C',
    number: '03',
    title: 'Social Media Management',
    headline: 'Monthly planning, design, captions, and consistent posting.',
    description:
      'We plan, create, and manage your social media content so your pages stay active and consistent.',
    deliverables: [
      'Content planning',
      'Monthly content calendars',
      'Post design',
      'Caption writing',
      'Publishing and scheduling (where supported)',
      'Account consistency & weekday engagement',
      'Content performance reporting',
    ],
    intendedAudience: 'Founders and growing companies that want reliable monthly execution.',
    portfolioPreview: {
      projectSlug: 'flyer-aesthetics',
      projectTitle: 'Flyer & Aesthetics',
      caption: 'Commercial flyers, product labels, and social campaign visuals.',
      imageUrl: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/cf8826250168551.6a1876c9de991.png',
      imageAlt: 'CraneBoost Studio commercial social media and flyer portfolio preview',
    },
    ctaLabel: 'View Packages',
    ctaHref: '/services#packages',
    relatedServiceSlugs: [
      'social-media-management',
      'social-media-strategy',
      'social-media-account-management',
    ],
  },
];
