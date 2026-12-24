import type { OneTimeOffer, PricingPackage, PricingSettings } from '../lib/types';

/**
 * CENTRAL PRICING CONFIGURATION — CraneBoost Studio
 * Single source of truth for monthly packages, one-time project offers,
 * add-ons, and enquiry budget tiers across every page.
 *
 * Policy: No automatic card billing or subscriptions.
 */

export const MONTHLY_PACKAGES: PricingPackage[] = [
  {
    _id: 'package-starter',
    name: 'Starter',
    slug: 'starter',
    priceDisplay: '₦100,000',
    billingPeriod: '/month',
    recommended: false,
    postsSummary: '8 designed posts / month',
    storiesSummary: 'Stories available as add-on',
    platformsSummary: '1 social media platform',
    description: 'For small businesses building a clean, steady presence on one platform.',
    features: [
      '1 social media platform',
      '8 designed posts per month',
      'Caption writing',
      'Hashtag research',
      'Content planning',
      'Post scheduling',
      'Basic brand strategy',
      'Monthly performance report',
    ],
    notIncluded: [
      'Short video edits & stories (available as add-ons)',
      'Paid ad spend & ad management',
      'On-location photography or filming',
    ],
    howToRequest: 'Pick Starter to share your brief and confirm your start date.',
    ctaLabel: 'Start With Starter',
    order: 1,
    published: true,
  },
  {
    _id: 'package-growth',
    name: 'Growth',
    slug: 'growth',
    priceDisplay: '₦175,000',
    billingPeriod: '/month',
    badge: 'Recommended',
    recommended: true,
    postsSummary: '12 designed posts + 2 short videos / month',
    storiesSummary: '4 stories / month',
    platformsSummary: '2 social media platforms',
    description: 'For growing businesses that need regular posts, short videos, and active replies.',
    features: [
      '2 social media platforms',
      '12 designed posts per month',
      '2 short video edits per month',
      '4 stories per month',
      'Caption writing',
      'Hashtag research',
      'Content planning and scheduling',
      'Weekday comment and message management',
      'Basic competitor research',
      'Monthly strategy consultation',
      'Monthly performance report',
    ],
    notIncluded: [
      'Paid ad spend & ad management (add-on available)',
      'On-location photography or filming',
    ],
    howToRequest: 'Pick Growth to confirm your platforms and monthly calendar.',
    ctaLabel: 'Start With Growth',
    order: 2,
    published: true,
  },
  {
    _id: 'package-growth-plus',
    name: 'Growth Plus',
    slug: 'growth-plus',
    priceDisplay: '₦250,000',
    billingPeriod: '/month',
    recommended: false,
    postsSummary: '20 designed posts + 4 short videos / month',
    storiesSummary: '8 stories / month',
    platformsSummary: '3 social media platforms',
    description: 'For established brands that need multi-platform content, ads management, and bi-weekly reviews.',
    features: [
      '3 social media platforms',
      '20 designed posts per month',
      '4 short video edits per month',
      '8 stories per month',
      'Caption writing',
      'Hashtag research',
      'Content planning and scheduling',
      'Weekday comment and message management',
      'Advanced brand strategy',
      'Detailed competitor research',
      'Facebook and Instagram ad management',
      'Twice-monthly performance reports',
      'Twice-monthly strategy consultations',
    ],
    notIncluded: [
      'Paid ad spend (paid directly by client to ad platforms)',
      'On-location photography or filming',
    ],
    howToRequest: 'Pick Growth Plus to align on platforms and onboarding.',
    ctaLabel: 'Start With Growth Plus',
    order: 3,
    published: true,
  },
];

export const ONE_TIME_PROJECTS: OneTimeOffer[] = [
  {
    code: 'A',
    name: 'Flyer Design',
    slug: 'flyer-design',
    startingPrice: 'Starting from ₦10,000',
    serviceValue: 'Flyer Design',
    summary: 'Clean promotional flyers and event posters built to read clearly on phones and print.',
    deliverables: [
      'Custom layout for your offer',
      'High-resolution social & print export',
      '1 revision round included',
    ],
    idealFor: 'Sales promos, product launches, and events.',
  },
  {
    code: 'B',
    name: 'Social Media Design Bundle',
    slug: 'social-media-design-bundle',
    startingPrice: 'Starting from ₦15,000',
    serviceValue: 'Social Media Design',
    summary: 'A matching set of branded posts or carousels without a monthly plan.',
    deliverables: [
      'Coordinated post or carousel set',
      'Matched brand colours & typography',
      'Ready-to-post 1:1 or 4:5 sizes',
    ],
    idealFor: 'SMEs and personal brands needing a fresh content batch.',
  },
  {
    code: 'C',
    name: 'Motion Graphics',
    slug: 'motion-graphics',
    startingPrice: 'Starting from ₦15,000',
    serviceValue: 'Motion Graphics',
    summary: 'Short animated adverts, logo reveals, and product motion videos built to grab attention.',
    deliverables: [
      'Custom 2D animation or video advert',
      'Formatted for Reels, TikTok, or widescreen',
      'Final MP4 export + 1 revision round',
    ],
    idealFor: 'Product highlights, promos, and paid social ads.',
  },
  {
    code: 'D',
    name: 'Promotional Campaign Package',
    slug: 'promotional-campaign-package',
    startingPrice: 'Custom quotation',
    serviceValue: 'Other',
    summary: 'A full launch kit combining flyers, carousels, and animated adverts for one campaign.',
    deliverables: [
      'Unified campaign direction',
      'Mix of static graphics & motion videos',
      'Scope tailored to your deliverables',
    ],
    idealFor: 'New product launches and seasonal sales pushes.',
  },
];

export const PRICING_SETTINGS_DEFAULTS: PricingSettings = {
  sectionTitle: 'Monthly Social Media Management Packages',
  subtitle: 'Clear monthly plans for Nigerian and international businesses. No automatic card billing.',
  oneTimeTitle: 'One-Time Creative Projects',
  oneTimeSubtitle: 'Need designs or motion videos without a monthly plan? Start here.',
  oneTimeDisclaimer:
    'These are starting prices, not fixed rates. Final quotes depend on scope and workload. One-time projects require an agreed deposit before production starts.',
  oneTimeOffers: ONE_TIME_PROJECTS,
  addOnsTitle: 'Optional Add-Ons',
  addOns: [
    { title: 'Additional platform', price: '₦20,000/month' },
    { title: 'Extra graphic design', price: '₦3,000/post' },
    { title: 'Extra short video editing', price: '₦7,500/video' },
    { title: 'Social media account setup', price: '₦15,000 one-time' },
    { title: 'Ad management for Starter and Growth', price: '₦20,000/month' },
    { title: 'Brand identity design', price: 'From ₦35,000' },
  ],
  importantInfoTitle: 'Important Terms',
  importantNotes: [
    'Ad budgets are paid separately by clients directly to ad platforms.',
    'Photography and on-location filming are quoted separately.',
    'Each content item includes one revision round.',
    'Monthly post counts cover total pieces adapted across platforms.',
    'Short video edits use client-supplied footage unless motion graphics are ordered.',
    'No automatic card billing — monthly plans are invoiced per cycle.',
  ],
  ctaHeading: 'Not sure which plan fits?',
  ctaText: 'Share your goals and we will recommend the right package or send a custom quote.',
  ctaButtonLabel: 'Get a Quote',
};

export const ENQUIRY_BUDGET_OPTIONS = [
  '₦10,000 – ₦25,000 (Flyer / Bundle / Short Motion)',
  '₦25,000 – ₦75,000 (Campaign / Brand Identity)',
  '₦100,000/month (Starter Package)',
  '₦175,000/month (Growth Package)',
  '₦250,000+/month (Growth Plus / Multi-Channel)',
  'Custom Budget (NGN or International USD)',
] as const;

export const ENQUIRY_SERVICE_OPTIONS = [
  'Motion Graphics',
  'Social Media Design',
  'Flyer Design',
  'Brand Identity',
  'Social Media Management',
  'Other',
] as const;

export const ENQUIRY_TIMELINE_OPTIONS = [
  'Urgent (as soon as possible)',
  'Standard (within 1–2 weeks)',
  'Monthly ongoing management',
  'Flexible / Planning ahead',
] as const;
