import type { ServiceCategoryGroup } from '../lib/types';

/**
 * THREE-CATEGORY AGENCY SERVICE ARCHITECTURE — CraneBoost Studio
 * Organises all existing CraneBoost capabilities (Motion, Graphic Design,
 * Advertising Creatives, Brand Identity, Content Creation, Strategy, Account Management)
 * into three clear buyer-oriented categories without losing existing services.
 */
export const SERVICE_CATEGORIES: ServiceCategoryGroup[] = [
  {
    id: 'motion-and-advertising',
    code: 'Category A',
    number: '01',
    title: 'Motion and Advertising',
    headline: 'Motion graphics and animated adverts built to communicate offers and capture attention.',
    description:
      'Static visuals alone are easy to scroll past. Our motion and advertising work helps businesses communicate offers clearly, highlight product value, and stop attention across social feeds, launch campaigns, and digital screens.',
    deliverables: [
      'Promotional motion graphics',
      'Animated advertisements',
      'Product animations',
      'Short-form video adverts',
      'Logo animations',
      'Social media video content',
      'Campaign animations',
    ],
    intendedAudience:
      'Startups, SMEs, product brands, and established companies running launches, promotional sales, or paid social adverts.',
    portfolioPreview: {
      projectSlug: 'video-animations',
      projectTitle: 'Video & Animations',
      caption: 'Commercial 2D animations, brand reels & video edits produced in After Effects, Illustrator & CapCut.',
      imageUrl: 'https://mir-s3-cdn-cf.behance.net/projects/808/443380250164129.Y3JvcCw4MDgsNjMyLDAsMA.jpg',
      imageAlt: 'CraneBoost Studio Video and Animations motion graphics portfolio preview',
    },
    ctaLabel: 'Request a Motion Quote',
    ctaHref: '/contact?service=Motion%20Graphics',
    relatedServiceSlugs: ['motion-graphics', 'advertising-creatives'],
  },
  {
    id: 'social-media-design',
    code: 'Category B',
    number: '02',
    title: 'Social Media Design',
    headline: 'Cohesive graphics, carousels, flyers, and brand visuals that build immediate credibility.',
    description:
      'Your visual presentation decides how seriously customers take your business within seconds. We design crisp, brand-consistent graphics, flyers, product layouts, and visual identity kits engineered for clarity on mobile screens.',
    deliverables: [
      'Social media graphics',
      'Instagram carousels',
      'Promotional flyers',
      'Product graphics',
      'Campaign designs',
      'Brand consistency & identity collateral',
      'Social media content creation',
    ],
    intendedAudience:
      'Nigerian SMEs, personal brands, retail & e-commerce stores, and international businesses seeking agency-grade design consistency.',
    portfolioPreview: {
      projectSlug: 'brand-identity-designs',
      projectTitle: 'Brand Identity Designs',
      caption: '31-piece social media visual system and promotional flyer series.',
      imageUrl: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/94112f250097091.6a16e87cee91e.jpg',
      imageAlt: 'CraneBoost Studio social media design campaign preview',
    },
    ctaLabel: 'Request Design Quote',
    ctaHref: '/contact?service=Social%20Media%20Design',
    relatedServiceSlugs: ['graphic-design', 'content-creation', 'brand-identity-design'],
  },
  {
    id: 'social-media-management',
    code: 'Category C',
    number: '03',
    title: 'Social Media Management',
    headline: 'Structured monthly planning, design, copywriting, and consistent account execution.',
    description:
      'Inconsistent posting quietly costs growing businesses trust and inbound leads. We manage your monthly calendar from strategy and post design through caption writing, scheduling, and performance reporting so your brand stays active and aligned.',
    deliverables: [
      'Content planning',
      'Monthly content calendars',
      'Post design',
      'Caption writing',
      'Publishing and scheduling (where supported)',
      'Account consistency & weekday engagement',
      'Content performance reporting',
    ],
    intendedAudience:
      'Founders, growing SMEs, and established companies that want a dependable agency team managing their monthly online presence.',
    portfolioPreview: {
      projectSlug: 'flyer-aesthetics',
      projectTitle: 'Flyer & Aesthetics',
      caption: 'Commercial flyers, social promotions, and campaign creatives designed for active audiences.',
      imageUrl: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/cf8826250168551.6a1876c9de991.png',
      imageAlt: 'CraneBoost Studio commercial social media and flyer portfolio preview',
    },
    ctaLabel: 'Compare Monthly Packages',
    ctaHref: '/services#packages',
    relatedServiceSlugs: [
      'social-media-management',
      'social-media-strategy',
      'social-media-account-management',
    ],
  },
];
