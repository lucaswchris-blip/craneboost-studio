import type { OneTimeOffer, PricingPackage, PricingSettings } from '../lib/types';

/**
 * CENTRAL PRICING CONFIGURATION — CraneBoost Studio
 * Update monthly management packages, one-time project starting offers,
 * optional add-ons, and enquiry budget tiers from this single file
 * (and keep Sanity Studio Pricing documents synchronized).
 *
 * Policy: No subscriptions or automatic billing. All packages and one-time
 * projects are quoted and invoiced cleanly upon scope confirmation.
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
    description: 'Built for small businesses establishing a clean, consistent social media presence.',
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
      'Short-form video edits & stories (available as add-ons)',
      'Paid advertising spend & ad campaign management',
      'On-location photography or filming',
    ],
    howToRequest: 'Select Starter below to submit your brand brief and confirm your start date.',
    ctaLabel: 'Request Starter Package',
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
    description: 'Ideal for growing businesses looking to increase visibility, consistency, and engagement.',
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
      'Paid advertising budgets & Facebook/Instagram ad management (add-on available)',
      'On-location photography or filming',
    ],
    howToRequest: 'Select Growth below to book your onboarding brief and monthly content plan.',
    ctaLabel: 'Request Growth Package',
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
    description: 'Designed for established brands seeking comprehensive, multi-platform social media management.',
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
      'Paid advertising spend (paid directly by client to ad platforms)',
      'On-location photography or filming',
    ],
    howToRequest: 'Select Growth Plus below to schedule a strategy alignment and onboarding.',
    ctaLabel: 'Request Growth Plus',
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
    summary:
      'High-clarity promotional flyers, launch posters, and event visuals crafted for immediate mobile and print legibility.',
    deliverables: [
      'Custom concept tailored to your offer & brand',
      'High-resolution digital & social-ready export',
      'One structured revision round included',
    ],
    idealFor: 'Product launches, sales promotions, events, and announcements.',
  },
  {
    code: 'B',
    name: 'Social Media Design Bundle',
    slug: 'social-media-design-bundle',
    startingPrice: 'Starting from ₦15,000',
    serviceValue: 'Social Media Design',
    summary:
      'Cohesive multi-post graphics or swipeable carousel visuals designed to elevate your feed without a monthly retainer.',
    deliverables: [
      'Coordinated social graphics or carousel set',
      'Consistent typography & brand colour application',
      'Platform-optimised aspect ratios (1:1 / 4:5)',
    ],
    idealFor: 'SMEs, personal brands, and campaigns needing a cohesive content batch.',
  },
  {
    code: 'C',
    name: 'Motion Graphics',
    slug: 'motion-graphics',
    startingPrice: 'Starting from ₦15,000',
    serviceValue: 'Motion Graphics',
    summary:
      'Attention-grabbing logo animations, short-form animated adverts, and product motion cuts built for modern feeds.',
    deliverables: [
      'Animated advert, logo reveal, or product motion cut',
      'Paced for vertical Reels/TikTok or widescreen display',
      'Ready-to-publish MP4 export after review',
    ],
    idealFor: 'Businesses promoting offers, launches, and brand visibility through video.',
  },
  {
    code: 'D',
    name: 'Promotional Campaign Package',
    slug: 'promotional-campaign-package',
    startingPrice: 'Custom quotation',
    serviceValue: 'Other',
    summary:
      'Combined visual direction, campaign graphics, flyers, and motion adverts tailored to a specific launch or seasonal push.',
    deliverables: [
      'Unified campaign visual direction',
      'Mix of static flyers, carousels & motion creatives',
      'Tailored scope based on complexity & workload',
    ],
    idealFor: 'Brands launching new products, seasonal sales, or multi-channel campaigns.',
  },
];

export const PRICING_SETTINGS_DEFAULTS: PricingSettings = {
  sectionTitle: 'Monthly Social Media Management Packages',
  subtitle:
    'Structured monthly creative and account management for Nigerian and international businesses. No automatic billing or hidden subscriptions.',
  oneTimeTitle: 'One-Time Creative Projects',
  oneTimeSubtitle:
    'Need specific creative deliverables without a monthly commitment? Explore our starting offers below — final quotes are tailored to complexity, deliverables, and workload.',
  oneTimeDisclaimer:
    'Prices shown above are starting rates, not fixed prices for every brief. Custom quotations are provided after reviewing your project scope. One-time projects require an agreed deposit before production begins.',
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
  importantInfoTitle: 'Important Information',
  importantNotes: [
    'Advertising budgets are paid separately by clients directly to ad platforms.',
    'Photography and on-location filming are quoted separately.',
    'Each content item includes one structured revision round.',
    'Monthly post counts refer to total content pieces, which may be adapted across platforms.',
    'Short video editing uses client-supplied footage unless motion graphics are specified.',
    'No automatic subscriptions or recurring card charges — invoicing follows agreed terms.',
  ],
  ctaHeading: 'Not sure which package fits your business?',
  ctaText:
    'Tell us your goals and deliverables and we will prepare a clear project quote or monthly recommendation.',
  ctaButtonLabel: 'Request a Project Quote',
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
