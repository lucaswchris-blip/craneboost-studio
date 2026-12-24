import { MONTHLY_PACKAGES, PRICING_SETTINGS_DEFAULTS } from '../config/pricing';
import { CREATIVE_PROCESS_STEPS } from '../config/trust';
import type {
  AboutPageData,
  HomepageData,
  PricingPackage,
  PricingSettings,
  ProjectItem,
  ServiceItem,
  SiteSettings,
  TestimonialItem,
} from './types';

const CONFIGURED_CONTACT_EMAIL = import.meta.env.PUBLIC_CONTACT_EMAIL || 'craneboost@gmail.com';
const CONFIGURED_WHATSAPP_NUMBER = import.meta.env.PUBLIC_WHATSAPP_NUMBER || '';
const CONFIGURED_WHATSAPP_URL = import.meta.env.PUBLIC_WHATSAPP_URL || '';

export const FALLBACK_SITE_SETTINGS: SiteSettings = {
  brandName: 'CraneBoost Studio',
  legalEntity: 'CRANEBOOST LIMITED',
  cacNumber: 'RC: 8173314',
  location: 'Lagos, Nigeria',
  logoCobaltUrl: '/images/craneboost-logo-cobalt.png',
  logoWhiteUrl: '/images/craneboost-logo-white.png',
  faviconUrl: '/favicon.png',
  accentToken: 'cobalt',
  contactEmail: CONFIGURED_CONTACT_EMAIL,
  telegramNumber: '+234 816 154 5269',
  telegramUrl: 'https://t.me/+2348161545269',
  whatsappNumber: CONFIGURED_WHATSAPP_NUMBER || undefined,
  whatsappUrl: CONFIGURED_WHATSAPP_URL || undefined,
  tiktokHandle: '@craneboostltd',
  tiktokUrl: 'https://www.tiktok.com/@craneboostltd',
  behanceUrl: 'https://www.behance.net/cranebostudios',
  studioUrl: 'https://craneboost-studio.sanity.studio',
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'Work', href: '/work' },
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  footerTagline:
    'A Lagos-based creative agency delivering strategic graphic design, motion graphics, and monthly social media management for growing Nigerian and international businesses.',
  footerLegalNote: 'CRANEBOOST LIMITED (RC: 8173314) · Lagos, Nigeria',
  seoDefaultTitle: 'CraneBoost Studio — Design, Motion & Social Media Management in Lagos, Nigeria',
  seoDefaultDescription:
    'CraneBoost Studio is a creative agency in Lagos, Nigeria helping growing businesses build a stronger online presence through graphic design, motion graphics, and consistent social media management.',
  seoOgImageUrl: '/images/og-default.png',
};

export const FALLBACK_PROJECTS: ProjectItem[] = [
  {
    _id: 'project-brand-identity-designs',
    title: 'Brand Identity Designs',
    slug: 'brand-identity-designs',
    categories: ['Social Media Designs', 'Brand Identity', 'Campaign Design'],
    summary:
      'A 31-piece social media visual system and promotional flyer series crafted to help Craneboost Logs stand out cleanly across its digital space.',
    introduction:
      'This showcase presents a structured suite of social media graphics and promotional flyers designed for Craneboost Logs. Anchored in CraneBoost’s Cobalt Blue (#004AAD), Sky Mist backdrops, organic wave motifs, and bold geometric typography, the series maintains unmistakable consistency across seasonal greetings, product reliability messaging, and recurring audience touchpoints.',
    clientIndustry: 'Digital Services & Account Access Platform',
    projectObjective:
      'Establish a cohesive, high-trust visual language across recurring social media posts so prospective customers recognise the brand immediately in crowded mobile feeds.',
    creativeDirection:
      'High-contrast Cobalt Blue headlines paired with luminous Sky Mist backdrops, subtle organic wave overlays, studio portrait colour-matching, and consistent contact placement.',
    designProcess:
      'Defined a repeatable grid system in Adobe Photoshop with strict typography hierarchy, reusable brand signature placement, and balanced visual composition across all 31 square feed deliverables.',
    deliverables: [
      '31 square social media campaign visuals (1:1)',
      'Seasonal & weekday engagement flyer templates',
      'Consistent brand colour, logo & contact footer system',
    ],
    relatedServiceTitle: 'Social Media Design',
    relatedServiceHref: '/services#social-media-design',
    publishedDate: 'May 27, 2026',
    tools: ['Adobe Photoshop'],
    creativeFields: ['Branding', 'Graphic Design'],
    behanceUrl: 'https://www.behance.net/gallery/250097091/Brand-Identity-Designs',
    featured: true,
    order: 1,
    thumbnail: {
      url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/94112f250097091.6a16e87cee91e.jpg',
      alt: 'CraneBoost Studio social media design campaign visual in cobalt blue and sky mist',
      aspect: 'square',
    },
    coverImage: {
      url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/94112f250097091.6a16e87cee91e.jpg',
      alt: 'CraneBoost Brand Identity Designs showcase cover artwork',
      aspect: 'square',
    },
    gallery: [
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/94112f250097091.6a16e87cee91e.jpg',
        alt: 'CraneBoost campaign visual reading Reliability you can bank on in cobalt blue',
        caption: 'Core brand reliability graphic anchoring tight-tracked cobalt headlines over sky mist.',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/3fd624250097091.6a16e87ce434d.jpg',
        alt: 'CraneBoost seasonal New Year engagement social graphic',
        caption: 'Seasonal announcement built directly inside the unified brand system.',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/22c383250097091.6a16e87ce5a87.jpg',
        alt: 'CraneBoost brand awareness social media graphic with cobalt visual framing',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/63f15c250097091.6a16e87ce9c32.jpg',
        alt: 'CraneBoost digital platform positioning flyer with layered social icons',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/53c696250097091.6a16e87cec03f.jpg',
        alt: 'CraneBoost weekday social media engagement graphic',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/0dfc4b250097091.6a16e87cee48b.jpg',
        alt: 'CraneBoost weekend social campaign graphic highlighting platform access',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/24e4a8250097091.6a16e87cef350.jpg',
        alt: 'CraneBoost promotional flyer from the 31-piece social media campaign',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/ae084d250097091.6a16e87ce713e.jpg',
        alt: 'CraneBoost promotional social post with crisp display typography',
        aspect: 'square',
      },
    ],
    designDecisions: [
      'Anchored every visual in Cobalt Blue (#004AAD), Midnight Navy (#03245A), and Sky Mist (#E6F4FF) for immediate feed recognition.',
      'Paired tight-tracked bold geometric headlines with consistent bottom-left contact architecture so offers scan cleanly on mobile.',
      'Colour-graded lifestyle portraits to harmonize with the light-blue wave backdrop across all 31 deliverables.',
    ],
    seoTitle: 'Brand Identity Designs Case Study — Social Media Design Nigeria',
    seoDescription:
      'Explore CraneBoost Studio’s 31-piece social media design and brand identity campaign crafted in Lagos, Nigeria.',
  },
  {
    _id: 'project-video-animations',
    title: 'Video & Animations',
    slug: 'video-animations',
    categories: ['Motion Graphics', 'Campaign Design'],
    summary:
      'Commercial 2D animations, promotional motion graphics, and short-form video edits produced for brands across digital channels.',
    introduction:
      'This collection showcases commercial video edits and 2D brand animations designed to help businesses explain offers quickly and capture attention on social platforms. Produced across Adobe After Effects, Illustrator, and CapCut, each piece focuses on crisp pacing, brand legibility, and engaging visual transitions.',
    clientIndustry: 'Commercial Brands & Digital Campaigns',
    projectObjective:
      'Transform static brand elements and promotional messages into dynamic motion graphics and short-form video adverts built to hold viewer attention.',
    creativeDirection:
      'Clean kinetic typography, sharp vector animation, intentional scene pacing, and high-contrast visual framing optimised for modern screens.',
    designProcess:
      'Prepared clean vector layers in Adobe Illustrator, animated transitions and motion curves in After Effects, and completed final social-ready video pacing and audio sync in CapCut.',
    deliverables: [
      'Commercial 2D brand animations',
      'Short-form promotional video edits',
      'Social-ready motion graphics reels',
    ],
    relatedServiceTitle: 'Motion and Advertising',
    relatedServiceHref: '/services#motion-and-advertising',
    publishedDate: 'May 28, 2026',
    tools: ['Adobe After Effects', 'Adobe Illustrator', 'CapCut'],
    creativeFields: ['Motion Graphics', 'Animation'],
    behanceUrl: 'https://www.behance.net/gallery/250164129/Video-Animations',
    featured: true,
    order: 2,
    thumbnail: {
      url: 'https://mir-s3-cdn-cf.behance.net/projects/404/443380250164129.Y3JvcCw4MDgsNjMyLDAsMA.jpg',
      alt: 'CraneBoost Studio Video and Animations motion graphics showcase cover',
      aspect: 'landscape',
    },
    coverImage: {
      url: 'https://mir-s3-cdn-cf.behance.net/projects/404/443380250164129.Y3JvcCw4MDgsNjMyLDAsMA.jpg',
      alt: 'Video & Animations showcase cover by CraneBoost Studio',
      aspect: 'landscape',
    },
    gallery: [],
    videoEmbeds: [
      {
        title: 'Motion Reel 01 — Brand Animation',
        embedUrl:
          'https://www-ccv.adobe.io/v1/player/ccv/LzZsJFtc2kq/embed?api_key=behance1&bgcolor=%2303245A',
        description: 'Hosted via Behance / Adobe Media Player. Play inline or view on Behance.',
      },
      {
        title: 'Motion Reel 02 — Video Edit & Motion Graphics',
        embedUrl:
          'https://www-ccv.adobe.io/v1/player/ccv/TwJPYVWPhvL/embed?api_key=behance1&bgcolor=%2303245A',
        description: 'Hosted via Behance / Adobe Media Player. Play inline or view on Behance.',
      },
      {
        title: 'Motion Reel 03 — Campaign Animation',
        embedUrl:
          'https://www-ccv.adobe.io/v1/player/ccv/Iq2o6joVnJb/embed?api_key=behance1&bgcolor=%2303245A',
        description: 'Hosted via Behance / Adobe Media Player. Play inline or view on Behance.',
      },
    ],
    designDecisions: [
      'Engineered motion pacing to establish the core brand message within the opening seconds of playback.',
      'Combined scalable Illustrator artwork with clean After Effects keyframes for crisp playback across mobile and desktop screens.',
    ],
    seoTitle: 'Video & Animations Case Study — Motion Graphics Nigeria',
    seoDescription:
      'Watch commercial motion graphics, 2D animations, and short-form video adverts produced by CraneBoost Studio in Nigeria.',
  },
  {
    _id: 'project-flyer-aesthetics',
    title: 'Flyer & Aesthetics',
    slug: 'flyer-aesthetics',
    categories: ['Flyers and Advertising', 'Social Media Designs'],
    summary:
      'Commercial flyers, product packaging labels, event posters, and promotional graphics designed for scroll-stopping visual clarity.',
    introduction:
      'This 45-piece portfolio collection highlights promotional flyers, retail campaign graphics, product labels, and formal event designs created for growing businesses and brands. Every composition balances expressive imagery with structured hierarchy so offers, dates, and calls to action remain immediately readable.',
    clientIndustry: 'Retail, Beauty, Fragrance, FMCG & Events',
    projectObjective:
      'Communicate commercial offers, product features, and event announcements clearly across social feeds, print flyers, and product packaging.',
    creativeDirection:
      'Sector-matched colour palettes, studio lighting compositing, crisp display typography, and disciplined layout breathing room.',
    designProcess:
      'Structured each brief around primary focal hierarchy—product or portrait subject first, clear headline offer second, and cleanly aligned contact/ordering details below.',
    deliverables: [
      'Commercial promotional flyers (4:5 & 1:1)',
      'Retail & fragrance campaign graphics',
      'Product packaging labels & formal event posters',
    ],
    relatedServiceTitle: 'Social Media Design',
    relatedServiceHref: '/services#social-media-design',
    publishedDate: 'May 28, 2026',
    tools: ['Adobe Photoshop'],
    creativeFields: ['Graphic Design', 'Illustration'],
    behanceUrl: 'https://www.behance.net/gallery/250168551/Flyer-Aesthetics',
    featured: true,
    order: 3,
    thumbnail: {
      url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/cf8826250168551.6a1876c9de991.png',
      alt: 'Commercial event and promotional flyer designed by CraneBoost Studio',
      aspect: 'portrait',
    },
    coverImage: {
      url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/cf8826250168551.6a1876c9de991.png',
      alt: 'Flyer & Aesthetics portfolio showcase poster',
      aspect: 'portrait',
    },
    gallery: [
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/cf8826250168551.6a1876c9de991.png',
        alt: 'Formal ceremony announcement flyer with layered typography and metallic detail',
        aspect: 'portrait',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/4faae6250168551.6a1876c9dcb86.png',
        alt: 'Fragrance Collections promotional retail flyer with studio product composition',
        aspect: 'portrait',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/218282250168551.6a1876c9da862.jpg',
        alt: 'Multi-purpose scented liquid soap product packaging label design',
        aspect: 'portrait',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/5bcb0a250168551.6a1dc012d241d.png',
        alt: 'Square social media promotional graphic designed by CraneBoost Studio',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/25af7a250168551.6a1876c9db708.png',
        alt: 'Commercial promotional flyer with structured offer layout',
        aspect: 'portrait',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/968285250168551.6a1876c9dc4ae.jpg',
        alt: 'Social media campaign graphic from CraneBoost Studio archive',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/7751e2250168551.6a189f0b61d69.png',
        alt: 'Digital marketing flyer engineered for mobile feed clarity',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/972642250168551.6a189f0b63e19.png',
        alt: 'Commercial advertising visual from the Flyer & Aesthetics showcase',
        aspect: 'square',
      },
    ],
    designDecisions: [
      'Prioritised immediate mobile readability—putting the core offer, product focal point, and contact details in clear reading order.',
      'Adapted visual layouts purposefully across square feeds (1:1), portrait flyers (4:5), product packaging labels, and headers.',
    ],
    seoTitle: 'Flyer & Aesthetics Case Study — Graphic Design Services Lagos',
    seoDescription:
      'View promotional flyers, advertising graphics, and product packaging labels created by CraneBoost Studio in Lagos, Nigeria.',
  },
  {
    _id: 'project-logos-and-info-card',
    title: 'Logos and Info-card',
    slug: 'logos-and-info-card',
    categories: ['Brand Identity'],
    summary:
      'A curated showcase of original brand logos, monograms, and identity info-cards crafted across tech, retail, beauty, and fashion.',
    introduction:
      'This group of work showcases logos and info-cards designed for businesses and emerging brands. From CraneBoost’s own stacked script wordmark to geometric emblems for fintech, minimal device marks for electronics retail, and refined crests for beauty houses, every mark is engineered for clarity from social avatars to print.',
    clientIndustry: 'Technology, Retail, Fashion, Beauty & Events',
    projectObjective:
      'Give startups and growing businesses distinctive, memorable brand marks that hold visual authority across digital profiles and print collateral.',
    creativeDirection:
      'Tailored visual symbolism—moving effortlessly between crisp geometric minimalism, luxury serif emblems, and expressive custom lettering.',
    designProcess:
      'Developed clean vector concepts in Illustrator and presented each identity on structured info-cards in Photoshop to test contrast across light and dark applications.',
    deliverables: [
      'Custom primary logo marks & wordmarks',
      'Light & dark background identity lockups',
      'Branded business info-card layouts',
    ],
    relatedServiceTitle: 'Social Media Design',
    relatedServiceHref: '/services#social-media-design',
    publishedDate: 'May 28, 2026',
    tools: ['Adobe Photoshop', 'Adobe Illustrator'],
    creativeFields: ['Logo Design'],
    behanceUrl: 'https://www.behance.net/gallery/250169273/Logos-and-Info-card',
    featured: true,
    order: 4,
    thumbnail: {
      url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/c5878b250169273.6a187a0b97028.png',
      alt: 'CraneBoost official white script logo mark centered on solid Cobalt Blue',
      aspect: 'square',
    },
    coverImage: {
      url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/c5878b250169273.6a187a0b97028.png',
      alt: 'CraneBoost official logo card from Logos and Info-card showcase',
      aspect: 'square',
    },
    gallery: [
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/c5878b250169273.6a187a0b97028.png',
        alt: 'CraneBoost official brush-script brand mark on Cobalt Blue',
        caption: 'CraneBoost — Official studio wordmark with upward growth arrow.',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/493907250169273.6a189e5f7d8df.jpg',
        alt: 'The Humanity Coin geometric emerald hexagon logo mark',
        caption: 'The Humanity Coin — Geometric token emblem paired with tracked sans-serif typography.',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/871074250169273.6a187a0b99426.jpg',
        alt: 'Bells Gadget Stores monochrome minimalist icon and wordmark',
        caption: 'Bells Gadget Stores — Minimal device monogram for consumer electronics.',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/6e9934250169273.6a187a0b99deb.jpg',
        alt: 'Wigged by Betty gold silhouette medallion and script logo',
        caption: 'Wigged by Betty — Luxury gold emblem on deep obsidian.',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/01dcce250169273.6a189e5f7ddf9.jpg',
        alt: 'Gems Galore fine-line jewellery illustration and serif wordmark',
        caption: 'Gems Galore — Editorial line-art identity on midnight navy.',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/8dced7250169273.6a187a0b97c74.jpg',
        alt: 'Micro Sparkles apparel hanger and diamond wordmark logo',
        caption: 'Micro Sparkles — Retail identity integrating apparel and diamond motifs.',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/827e61250169273.6a187a0b98ec4.jpg',
        alt: 'Neks Fabrics dressmaker silhouette and royal blue script mark',
        caption: 'Neks Fabrics — Bespoke textile brand identity.',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/1a7438250169273.6a2d58e74b924.jpg',
        alt: 'Classic Touch rose-gold and espresso beauty brand mark',
        caption: 'Classic Touch — Refined serif wordmark with custom beauty symbol.',
        aspect: 'square',
      },
    ],
    designDecisions: [
      'Matched mark geometry and typographic weight strictly to each business category and target customer.',
      'Validated legibility down to small circular profile avatars as well as full info-card headers.',
    ],
    seoTitle: 'Logos & Brand Identity Case Study — CraneBoost Studio',
    seoDescription:
      'Original logos, brand marks, and info-cards designed by CraneBoost Studio for Nigerian and international businesses.',
  },
  {
    _id: 'project-music-art-covers',
    title: 'Music Art Covers',
    slug: 'music-art-covers',
    categories: ['Campaign Design', 'Flyers and Advertising'],
    summary:
      'Atmospheric album and single cover art crafted for recording artists and music labels across digital streaming platforms.',
    introduction:
      'This group of work showcases music art covers designed for independent artists and labels. Each square release sleeve translates sonic mood into strong visual storytelling using studio retouching, custom illustration, atmospheric lighting, and display lettering.',
    clientIndustry: 'Music, Entertainment & Independent Labels',
    projectObjective:
      'Create striking, memorable release artwork that commands attention on streaming playlists and promotional social feeds.',
    creativeDirection:
      'Cinematic lighting, editorial portrait compositing, genre-authentic colour grading, and custom display typography.',
    designProcess:
      'Built custom visual compositions in Adobe Photoshop from artist photography and bespoke illustration layers, testing readability at streaming thumbnail scales.',
    deliverables: [
      'High-resolution square cover artwork (1:1)',
      'Digital streaming & promotional release assets',
      'Custom typographic title treatments',
    ],
    relatedServiceTitle: 'Social Media Design',
    relatedServiceHref: '/services#social-media-design',
    publishedDate: 'May 28, 2026',
    tools: ['Adobe Photoshop'],
    creativeFields: ['Graphic Design', 'Illustration'],
    behanceUrl: 'https://www.behance.net/gallery/250170055/Music-Art-Covers',
    featured: true,
    order: 5,
    thumbnail: {
      url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/18c558250170055.6a187d3b3b7b6.jpg',
      alt: 'LARMA — EDEN music cover art with sculptural portrait and silver serif lettering',
      aspect: 'square',
    },
    coverImage: {
      url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/18c558250170055.6a187d3b3b7b6.jpg',
      alt: 'Music Art Covers lead showcase LARMA EDEN',
      aspect: 'square',
    },
    gallery: [
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/18c558250170055.6a187d3b3b7b6.jpg',
        alt: 'LARMA — EDEN editorial single cover artwork',
        caption: 'LARMA — EDEN.',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/35402a250170055.6a187d3b3bc72.jpg',
        alt: 'Labans ft Ehiz Ogie — Ease Your Mind illustrated music cover art',
        caption: 'Labans ft. Ehiz Ogie — Ease Your Mind.',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/b9d3a8250170055.6a187d3b3d1ff.jpg',
        alt: 'BISI — Tyrant dark atmospheric single cover artwork',
        caption: 'BISI — Tyrant.',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/66ff18250170055.6a187d3b3d69f.jpg',
        alt: 'Vedo — Body cover artwork featuring Designed by Regzy credit',
        caption: 'Vedo — Body (Designed by Regzy).',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/90f8e2250170055.6a187d3b3db18.jpg',
        alt: 'Victor Aderoju — Ade Ori portrait music cover artwork',
        caption: 'Victor Aderoju — Ade Ori.',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/453266250170055.6a187d3b3cc07.jpg',
        alt: 'SMAJ — Pandemic Mixtape urban cover art',
        caption: 'SMAJ — Pandemic Mixtape.',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/c5e7f2250170055.6a189dc7dfb3a.jpg',
        alt: 'Solid x Sknyy — Love Dance single cover design',
        caption: 'Solid x Sknyy — Love Dance.',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/c88c55250170055.6a189dc7de9ce.jpg',
        alt: 'Emma — Loves Not Dead music artwork',
        caption: "Emma — Love's Not Dead.",
        aspect: 'square',
      },
    ],
    designDecisions: [
      'Engineered strong tonal contrast and silhouette clarity so covers stay unmistakable even at small streaming thumbnail sizes.',
      'Matched retouching, mood lighting, and display lettering to each release’s genre.',
    ],
    seoTitle: 'Music Art Covers Case Study — CraneBoost Studio',
    seoDescription:
      'Original album and single cover art created by CraneBoost Studio for independent artists and music labels.',
  },
  {
    _id: 'project-inside-craneboost',
    title: 'Inside Craneboost',
    slug: 'inside-craneboost',
    categories: ['Brand Identity', 'Campaign Design'],
    summary:
      'Official studio brand presentation outlining CraneBoost’s philosophy, creative capabilities, incorporation, and visual discipline.',
    introduction:
      'CraneBoost is a founder-led creative agency focused on helping businesses build a stronger digital presence through strategic social media management, content creation, branding, and creative design. This 8-slide brand presentation establishes CraneBoost’s clean editorial positioning.',
    clientIndustry: 'Creative Agency & Digital Media',
    projectObjective:
      'Present CraneBoost’s agency positioning, service pillars, corporate legitimacy (RC: 8173314), and software fluency in a refined editorial format.',
    creativeDirection:
      'Pure white editorial canvas, tightly tracked black neo-grotesque headlines, disciplined negative space, and crisp widescreen 2:1 framing.',
    designProcess:
      'Designed an 8-slide narrative architecture in Adobe Photoshop emphasizing clarity, accountability, and direct visual hierarchy.',
    deliverables: [
      '8-slide widescreen brand presentation deck (2:1)',
      'Studio positioning & credentials layout system',
      'Editorial typography & monochrome geometric motif',
    ],
    relatedServiceTitle: 'Social Media Management',
    relatedServiceHref: '/services#social-media-management',
    publishedDate: 'May 29, 2026',
    tools: ['Adobe Photoshop'],
    creativeFields: ['Art Direction', 'Graphic Design'],
    behanceUrl: 'https://www.behance.net/gallery/250213987/Inside-Craneboost',
    featured: false,
    order: 6,
    thumbnail: {
      url: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/9eff4a250213987.6a19a159dff8c.jpg',
      alt: 'Inside Craneboost presentation opening slide reading What we do',
      aspect: 'wide',
    },
    coverImage: {
      url: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/9eff4a250213987.6a19a159dff8c.jpg',
      alt: 'Inside Craneboost studio presentation cover slide',
      aspect: 'wide',
    },
    gallery: [
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/9eff4a250213987.6a19a159dff8c.jpg',
        alt: 'Inside Craneboost Slide 1 — Creative Presentation cover titled What we do',
        caption: 'Editorial typography-led opening slide establishing the agency register.',
        aspect: 'wide',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/c81f92250213987.6a22ece94a905.jpg',
        alt: 'Inside Craneboost Slide 2 — Founder introduction featuring Favour Ajayi',
        caption: 'Founder introduction uniting multidisciplinary design and social media leadership.',
        aspect: 'wide',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/e2e5f0250213987.6a19c32c614a7.jpg',
        alt: 'Inside Craneboost Slide 3 — Core design and management disciplines',
        aspect: 'wide',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/f4a234250213987.6a19c32c61c8f.jpg',
        alt: 'Inside Craneboost Slide 4 — Why Craneboost and corporate incorporation RC 8173314',
        aspect: 'wide',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/59410a250213987.6a19c32c63474.jpg',
        alt: 'Inside Craneboost Slide 5 — Adobe Creative Suite, CapCut, and Canva tool fluency',
        aspect: 'wide',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/9c18f8250213987.6a19c32c62cb1.jpg',
        alt: 'Inside Craneboost Slide 6 — Experience timeline from 2018 to present',
        aspect: 'wide',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/4be9ae250213987.6a19c60643cbf.jpg',
        alt: 'Inside Craneboost Slide 7 — The Craneboost Edge positioning statement',
        aspect: 'wide',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/190d7f250213987.6a19c606441a2.jpg',
        alt: 'Inside Craneboost Slide 8 — Closing agency invitation slide',
        aspect: 'wide',
      },
    ],
    designDecisions: [
      'Used an unornamented pure-white editorial canvas with tight-tracked neo-grotesque typography so every statement reads with authority.',
      'Balanced generous negative space with structured 2:1 widescreen framing.',
    ],
    seoTitle: 'Inside Craneboost — Agency Brand Presentation',
    seoDescription:
      'Explore the brand presentation behind CraneBoost Studio — creative agency credentials, capabilities, and design philosophy.',
  },
];

export const FALLBACK_SERVICES: ServiceItem[] = [
  {
    _id: 'service-motion-graphics',
    title: 'Motion Graphics',
    slug: 'motion-graphics',
    category: 'Motion and Advertising',
    shortSummary:
      'Promotional motion graphics, animated adverts, logo reveals, and product animations built to capture attention.',
    description:
      'Motion elevates how audiences understand your offers. Using After Effects, Premiere Pro, Illustrator, and CapCut, we craft animated adverts, product animations, logo animations, and short-form social video content.',
    deliverables: [
      'Promotional motion graphics & animated advertisements',
      'Product animations & logo animations',
      'Short-form video adverts & campaign animations',
    ],
    enquiryLabel: 'Request Motion Quote',
    order: 1,
    published: true,
  },
  {
    _id: 'service-advertising-creatives',
    title: 'Advertising Creatives',
    slug: 'advertising-creatives',
    category: 'Motion and Advertising',
    shortSummary:
      'Scroll-stopping static and animated ad visuals engineered to communicate commercial offers clearly.',
    description:
      'Paid campaigns and product launches perform best when the creative stops the scroll and communicates value in seconds. We design conversion-focused flyers, video adverts, and campaign creative sets.',
    deliverables: [
      'Static & animated ad creative variations',
      'Offer-focused visual hierarchy',
      'Facebook & Instagram ad management support (ad spend separate)',
    ],
    enquiryLabel: 'Request Ad Creatives',
    order: 2,
    published: true,
  },
  {
    _id: 'service-graphic-design',
    title: 'Graphic Design',
    slug: 'graphic-design',
    category: 'Social Media Design',
    shortSummary:
      'Promotional flyers, product graphics, campaign designs, and packaging labels built with crisp visual hierarchy.',
    description:
      'Every graphic reflects your company’s standard. We produce clean promotional flyers, social graphics, product visuals, and print/digital collateral aligned tightly with your brand identity.',
    deliverables: [
      'Promotional flyers & product graphics',
      'Instagram carousels & social post designs',
      'Packaging labels, info-cards & release visuals',
    ],
    enquiryLabel: 'Request Flyer or Design Quote',
    order: 3,
    published: true,
  },
  {
    _id: 'service-content-creation',
    title: 'Content Creation',
    slug: 'content-creation',
    category: 'Social Media Design',
    shortSummary:
      'Cohesive monthly or campaign-based graphic bundles, carousels, stories, and visual assets for active feeds.',
    description:
      'We build coordinated sets of social media graphics, multi-slide carousels, stories, and short edited videos paired with clear captions so your brand shows up consistently every week.',
    deliverables: [
      'Social media design bundles & carousels',
      'Branded story graphics & vertical video edits',
      'Structured campaign content themes',
    ],
    enquiryLabel: 'Request Content Bundle',
    order: 4,
    published: true,
  },
  {
    _id: 'service-brand-identity-design',
    title: 'Brand Identity Design',
    slug: 'brand-identity-design',
    category: 'Social Media Design',
    shortSummary:
      'Distinctive logos, colour palettes, typography direction, and brand collateral that establish business credibility.',
    description:
      'We craft unified brand identities combining custom logo design, colour systems, typography pairing, and info-cards so startups, SMEs, and established companies look cohesive at every touchpoint.',
    deliverables: [
      'Primary & inverse logo suite',
      'Brand colour & typography direction',
      'Info-cards & social profile visual consistency kit',
    ],
    enquiryLabel: 'Request Brand Identity Quote',
    order: 5,
    published: true,
  },
  {
    _id: 'service-social-media-management',
    title: 'Social Media Management',
    slug: 'social-media-management',
    category: 'Social Media Management',
    shortSummary:
      'Structured monthly content planning, post design, caption writing, scheduling, and performance reporting.',
    description:
      'We take structured operational ownership of your brand’s social presence—combining monthly content calendars, visual design, caption writing, scheduling where supported, and clear performance reporting.',
    deliverables: [
      'Monthly content calendar & content planning',
      'Designed posts, stories & researched captions',
      'Scheduling & monthly performance reporting',
    ],
    enquiryLabel: 'View Monthly Packages',
    order: 6,
    published: true,
  },
  {
    _id: 'service-social-media-strategy',
    title: 'Social Media Strategy',
    slug: 'social-media-strategy',
    category: 'Social Media Management',
    shortSummary:
      'Clear content pillars, audience positioning, and competitor insights built around real business goals.',
    description:
      'Before designing content, we align on what your business sells, who you serve, and how each channel supports growth—delivering a practical content roadmap and regular strategy check-ins.',
    deliverables: [
      'Audience & competitor research',
      'Content pillars & brand tone framework',
      'Monthly or twice-monthly strategy consultations',
    ],
    enquiryLabel: 'Request Strategy Support',
    order: 7,
    published: true,
  },
  {
    _id: 'service-social-media-account-management',
    title: 'Social Media Account Management',
    slug: 'social-media-account-management',
    category: 'Social Media Management',
    shortSummary:
      'Account setup, profile alignment, weekday comment and message responsiveness, and ongoing channel consistency.',
    description:
      'Active channels require consistent oversight. We manage branded profile setup, weekday comment and inbox responses (on Growth & Growth Plus), and structured account consistency.',
    deliverables: [
      'Professional social profile setup & optimisation',
      'Weekday comment & direct message management',
      'Consistent publishing cadence & reporting',
    ],
    enquiryLabel: 'Enquire About Account Management',
    order: 8,
    published: true,
  },
];

export const FALLBACK_PRICING_PACKAGES: PricingPackage[] = MONTHLY_PACKAGES;
export const FALLBACK_PRICING_SETTINGS: PricingSettings = PRICING_SETTINGS_DEFAULTS;

export const FALLBACK_HOMEPAGE: HomepageData = {
  seoTitle: 'CraneBoost Studio — Design, Motion & Social Media Management in Lagos, Nigeria',
  seoDescription:
    'Design, motion graphics, and social media management for growing Nigerian and international businesses. View real agency work, transparent Naira pricing, and request a project quote.',
  sections: [
    {
      _key: 'sec-hero',
      sectionType: 'hero',
      enabled: true,
      layoutVariant: 'editorial',
      eyebrow: 'Creative Agency · Lagos, Nigeria & International',
      heading: 'Design, Motion and Social Media Management for Growing Businesses.',
      subheading:
        'We help businesses build a stronger online presence through strategic visual design, motion graphics and consistent social media content.',
      primaryCtaLabel: 'Request a Project Quote',
      primaryCtaHref: '/contact',
      secondaryCtaLabel: 'Explore Our Work',
      secondaryCtaHref: '/work',
      heroImages: [
        {
          url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/94112f250097091.6a16e87cee91e.jpg',
          alt: 'CraneBoost Studio social media design campaign visual',
          caption: 'Brand Identity Designs',
          aspect: 'square',
        },
        {
          url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/18c558250170055.6a187d3b3b7b6.jpg',
          alt: 'Campaign cover artwork created by CraneBoost Studio',
          caption: 'Music Art Covers',
          aspect: 'square',
        },
        {
          url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/c5878b250169273.6a187a0b97028.png',
          alt: 'Brand identity logo card designed by CraneBoost Studio',
          caption: 'Logos and Info-card',
          aspect: 'square',
        },
      ],
    },
    {
      _key: 'sec-what-we-do',
      sectionType: 'whatWeDo',
      enabled: true,
      layoutVariant: 'minimal',
      eyebrow: 'Core Agency Services',
      heading: 'Three focused disciplines built to help your business stand out and convert.',
      subheading:
        'Serving startups, SMEs, personal brands, and established companies across Nigeria and internationally.',
      primaryCtaLabel: 'Explore All Services & Deliverables',
      primaryCtaHref: '/services',
    },
    {
      _key: 'sec-selected-work',
      sectionType: 'selectedWork',
      enabled: true,
      layoutVariant: 'editorial',
      eyebrow: 'Selected Portfolio Projects',
      heading: 'Creative work that builds authority before you say a word.',
      subheading:
        'Explore real agency projects across motion graphics, social media designs, commercial flyers, brand identity, and campaigns.',
      primaryCtaLabel: 'Explore Full Portfolio',
      primaryCtaHref: '/work',
      featuredProjectSlugs: [
        'brand-identity-designs',
        'video-animations',
        'flyer-aesthetics',
        'logos-and-info-card',
      ],
    },
    {
      _key: 'sec-why-craneboost',
      sectionType: 'whyCraneBoost',
      enabled: true,
      layoutVariant: 'split',
      eyebrow: 'Why Choose CraneBoost Studio',
      heading: 'Built as a serious creative partner — not a one-off freelancer.',
      body: 'Growing businesses often struggle with scattered visuals, inconsistent posting, and designers who do not understand commercial positioning. CraneBoost Studio (CRANEBOOST LIMITED, RC: 8173314) unites brand direction, motion production, and structured social media execution under one accountable roof.',
      primaryCtaLabel: 'About CraneBoost Studio',
      primaryCtaHref: '/about',
      points: [
        {
          number: '01',
          title: 'Visual Clarity That Commands Trust',
          description:
            'Minimal, deliberate graphic and motion direction tailored to make SMEs and established companies look credible on first impression.',
        },
        {
          number: '02',
          title: 'Design, Motion & Management Under One Roof',
          description:
            'No disjointed hand-offs between separate designers, video editors, and social media managers — every asset speaks one cohesive brand language.',
        },
        {
          number: '03',
          title: 'Transparent Pricing & Registered Accountability',
          description:
            'Incorporated in Nigeria (RC: 8173314) with upfront Naira starting rates, clear deposit terms, defined deliverables, and direct communication.',
        },
      ],
    },
    {
      _key: 'sec-our-approach',
      sectionType: 'ourApproach',
      enabled: true,
      layoutVariant: 'editorial',
      eyebrow: 'Our Creative Process',
      heading: 'Four structured steps from project brief to final delivery.',
      subheading:
        'A clear, dependable workflow so you always know what happens next, what is required, and how revisions are handled.',
      points: CREATIVE_PROCESS_STEPS.map((s) => ({
        number: s.number,
        title: s.title,
        description: s.description,
      })),
    },
    {
      _key: 'sec-pricing',
      sectionType: 'pricing',
      enabled: true,
      layoutVariant: 'editorial',
      eyebrow: 'Monthly Retainers',
      heading: PRICING_SETTINGS_DEFAULTS.sectionTitle,
      subheading: PRICING_SETTINGS_DEFAULTS.subtitle,
    },
    {
      _key: 'sec-one-time',
      sectionType: 'oneTimeProjects',
      enabled: true,
      layoutVariant: 'minimal',
      eyebrow: 'Project-Based Work',
      heading: PRICING_SETTINGS_DEFAULTS.oneTimeTitle,
      subheading: PRICING_SETTINGS_DEFAULTS.oneTimeSubtitle,
    },
    {
      _key: 'sec-trust-clarity',
      sectionType: 'trustClarity',
      enabled: true,
      layoutVariant: 'editorial',
      eyebrow: 'Working With Us',
      heading: 'Clear expectations before production starts.',
      subheading:
        'Straightforward terms covering deliverables, revisions, deposits, and how monthly management differs from one-time projects.',
    },
    {
      _key: 'sec-testimonials',
      sectionType: 'testimonials',
      enabled: true,
      layoutVariant: 'minimal',
      eyebrow: 'Client Feedback',
      heading: 'Verified client testimonials.',
    },
    {
      _key: 'sec-enquiry-cta',
      sectionType: 'enquiryCta',
      enabled: true,
      layoutVariant: 'dark',
      eyebrow: 'Start a Project',
      heading: 'Ready to upgrade how your business looks and communicates online?',
      subheading:
        'Tell us what you need — a single flyer, motion advert, brand identity, or full monthly social media management — and receive a clear project quote.',
      primaryCtaLabel: 'Request a Project Quote',
      primaryCtaHref: '/contact',
      secondaryCtaLabel: 'Message on Telegram',
      secondaryCtaHref: 'https://t.me/+2348161545269',
    },
  ],
};

export const FALLBACK_ABOUT_PAGE: AboutPageData = {
  eyebrow: 'About CraneBoost Studio',
  headline: 'A creative agency built for businesses that take their brand seriously.',
  introduction:
    'CraneBoost Studio is a registered creative design, motion graphics, and social media management agency based in Lagos, Nigeria, serving startups, SMEs, personal brands, and established companies locally and internationally.',
  founderName: 'Favour Ajayi',
  founderRole: 'Founder & Creative Director',
  founderBio:
    'A multidisciplinary creative designer and social media strategist dedicated to building visual systems at the intersection of clarity, culture, and commercial impact. Under Favour’s direction, CraneBoost Studio helps brands replace scattered visuals with cohesive design, motion, and reliable monthly execution.',
  founderPortrait: {
    url: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/c81f92250213987.6a22ece94a905.jpg',
    alt: 'Favour Ajayi — Founder and Creative Director of CraneBoost Studio',
    aspect: 'wide',
  },
  incorporationNote:
    'CraneBoost Studio operates as a fully incorporated Nigerian company — CRANEBOOST LIMITED (RC: 8173314) — built on creative discipline and corporate accountability.',
  philosophyHeading: 'Creative Philosophy',
  philosophyBody:
    'Good agency work is never decoration for its own sake. We design minimal, intentional graphics, motion adverts, and content calendars that clarify your offer, earn immediate visual trust, and make customers confident choosing your business.',
  approachHeading: 'How We Partner With Businesses',
  approachPoints: [
    {
      title: 'Business-First Direction',
      description:
        'Every flyer, motion reel, and monthly calendar starts with what you are selling, who you serve, and the action you want customers to take.',
    },
    {
      title: 'Agency Consistency',
      description:
        'From logos and social posts to animated adverts and captions, we keep every brand touchpoint disciplined and unmistakable.',
    },
    {
      title: 'Transparent Scope & Terms',
      description:
        'Upfront Nigerian Naira pricing, clear deposit milestones, defined deliverables, and responsive communication without guesswork.',
    },
  ],
  edgeHeading: 'The CraneBoost Edge',
  edgeBody:
    'We bridge the gap between strong visual aesthetics and dependable execution. By combining art direction, motion graphics production, and structured social media management, we give growing companies an accountable creative partner built for long-term digital credibility.',
  tools: [
    'Adobe Photoshop',
    'Adobe Illustrator',
    'Adobe After Effects',
    'Adobe Premiere Pro',
    'CapCut',
    'Canva',
  ],
  experienceTimeline: [
    { period: '2026 — Present', role: 'Video Strategist & Editor', organization: 'Genix Technologies' },
    { period: '2026 — Present', role: 'Senior Graphics Designer', organization: 'Selum Stores' },
    { period: '2024 — 2025', role: 'Senior Graphics Designer & Illustrator', organization: 'Microsparkles' },
    { period: '2022 — 2023', role: 'Graphics Designer & Illustrator', organization: 'Bells Gadgets' },
    { period: '2020 — 2021', role: 'Graphics Designer & Illustrator', organization: 'Free Daily Odds' },
    { period: '2018 — 2019', role: 'Graphics Designer & Illustrator', organization: 'Omaycrun Beauty' },
  ],
  ctaHeading: 'Ready to discuss your next project or monthly retainer?',
  ctaText:
    'Share your goals with CraneBoost Studio and we will respond with a tailored scope and quotation.',
  ctaButtonLabel: 'Request a Project Quote',
};

// Strictly empty unless genuine verified testimonials are published in Sanity CMS.
export const FALLBACK_TESTIMONIALS: TestimonialItem[] = [];
