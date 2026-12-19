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

export const FALLBACK_SITE_SETTINGS: SiteSettings = {
  brandName: 'CraneBoost',
  legalEntity: 'CRANEBOOST LIMITED',
  cacNumber: 'RC: 8173314',
  location: 'Lagos, Nigeria',
  logoCobaltUrl: '/images/craneboost-logo-cobalt.png',
  logoWhiteUrl: '/images/craneboost-logo-white.png',
  faviconUrl: '/favicon.png',
  accentToken: 'cobalt',
  contactEmail: 'info@craneboost.com',
  telegramNumber: '+234 816 154 5269',
  telegramUrl: 'https://t.me/+2348161545269',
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
    'A founder-led social media management and creative design studio helping brands build clear, consistent digital presence.',
  footerLegalNote: 'CRANEBOOST LIMITED (RC: 8173314) · Lagos, Nigeria',
  seoDefaultTitle: 'CraneBoost — Social Media Management & Creative Design Studio',
  seoDefaultDescription:
    'CraneBoost is a creative design and social media management studio helping businesses grow through brand identity, visual design, motion graphics, and strategic digital presence.',
  seoOgImageUrl: '/images/og-default.png',
};

export const FALLBACK_PROJECTS: ProjectItem[] = [
  {
    _id: 'project-brand-identity-designs',
    title: 'Brand Identity Designs',
    slug: 'brand-identity-designs',
    categories: ['Brand Identity', 'Social Media Design', 'Digital Campaigns'],
    summary:
      'A cohesive campaign of promotional and social media visuals designed to help Craneboost Logs stand out cleanly across its digital space.',
    introduction:
      'This showcase focuses on a set of flyers designed to help Craneboost Logs solution stand out in their media space. Built around CraneBoost’s signature Cobalt Blue (#004AAD), Sky Mist backdrops, organic wave motifs, and bold geometric typography, the campaign maintains visual consistency across seasonal announcements, reliability messaging, and daily social engagement.',
    publishedDate: 'May 27, 2026',
    tools: ['Adobe Photoshop'],
    creativeFields: ['Branding', 'Graphic Design'],
    behanceUrl: 'https://www.behance.net/gallery/250097091/Brand-Identity-Designs',
    featured: true,
    order: 1,
    thumbnail: {
      url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/94112f250097091.6a16e87cee91e.jpg',
      alt: 'CraneBoost campaign visual reading Reliability you can bank on in cobalt blue and sky mist',
      aspect: 'square',
    },
    coverImage: {
      url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/94112f250097091.6a16e87cee91e.jpg',
      alt: 'CraneBoost Brand Identity Designs hero artwork',
      aspect: 'square',
    },
    gallery: [
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/94112f250097091.6a16e87cee91e.jpg',
        alt: 'CraneBoost — Reliability you can bank on promotional social media flyer',
        caption: 'Core campaign visual anchoring Cobalt Blue typography against Sky Mist lighting.',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/3fd624250097091.6a16e87ce434d.jpg',
        alt: 'CraneBoost seasonal campaign design for New Year audience engagement',
        caption: 'Seasonal brand greeting integrated with the core Cobalt and Sky visual language.',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/22c383250097091.6a16e87ce5a87.jpg',
        alt: 'CraneBoost brand awareness social graphic featuring layered cobalt accents',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/63f15c250097091.6a16e87ce9c32.jpg',
        alt: 'CraneBoost product positioning flyer with depth-of-field social media icons',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/53c696250097091.6a16e87cec03f.jpg',
        alt: 'CraneBoost weekday engagement graphic in high-contrast cobalt blue',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/0dfc4b250097091.6a16e87cee48b.jpg',
        alt: 'CraneBoost weekend campaign artwork highlighting seamless platform access',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/24e4a8250097091.6a16e87cef350.jpg',
        alt: 'CraneBoost promotional flyer from the 31-piece social media series',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/ae084d250097091.6a16e87ce713e.jpg',
        alt: 'CraneBoost digital presence flyer featuring clean headline hierarchy',
        aspect: 'square',
      },
    ],
    designDecisions: [
      'Anchored every graphic in a disciplined Cobalt Blue (#004AAD), Midnight Navy (#03245A), and Sky Mist (#E6F4FF) palette for immediate feed recognition.',
      'Paired tight-tracked bold geometric headlines with expressive script accents and consistent bottom-left contact architecture.',
      'Color-graded portrait photography to integrate seamlessly with the light-blue wave motif across all 31 campaign slides.',
    ],
    seoTitle: 'Brand Identity Designs — CraneBoost Case Study',
    seoDescription:
      'A 31-piece brand identity and social media visual campaign created by CraneBoost.',
  },
  {
    _id: 'project-inside-craneboost',
    title: 'Inside Craneboost',
    slug: 'inside-craneboost',
    categories: ['Creative Direction', 'Brand Identity'],
    summary:
      'Studio brand presentation outlining CraneBoost’s philosophy, capabilities, tool stack, incorporation, and visual direction.',
    introduction:
      'CraneBoost is a founder-led brand focused on helping businesses build a stronger digital presence through strategic social media management, content creation, branding, and creative design. Founded with the goal of combining professional brand strategy with high-quality visual execution, CraneBoost works as a growth partner for businesses seeking long-term visibility and audience engagement.',
    publishedDate: 'May 29, 2026',
    tools: ['Adobe Photoshop'],
    creativeFields: ['Art Direction', 'Graphic Design'],
    behanceUrl: 'https://www.behance.net/gallery/250213987/Inside-Craneboost',
    featured: true,
    order: 2,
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
        caption: 'Editorial typography-led opening slide setting the studio register.',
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
        alt: 'Inside Craneboost Slide 8 — Closing invitation and studio contact details',
        aspect: 'wide',
      },
    ],
    designDecisions: [
      'Used an unornamented pure-white editorial canvas with tight-tracked neo-grotesque typography so every statement reads with clarity.',
      'Balanced generous negative space with structured 2:1 widescreen slide framing to present studio credentials cleanly.',
      'Paired minimal monochrome geometric forms with grounded brand accountability copy.',
    ],
    seoTitle: 'Inside Craneboost — Studio Identity & Direction',
    seoDescription:
      'Explore the studio presentation behind CraneBoost: founder vision, creative disciplines, tools, and brand philosophy.',
  },
  {
    _id: 'project-logos-and-info-card',
    title: 'Logos and Info-card',
    slug: 'logos-and-info-card',
    categories: ['Brand Identity'],
    summary:
      'A curated collection of bespoke brand marks, wordmarks, and identity info-cards crafted across tech, fashion, beauty, and retail.',
    introduction:
      'This group of work showcases the logos and info-card designed for brands. From CraneBoost’s own brush-script mark to geometric tokens for fintech, editorial wordmarks for beauty houses, and bold retail icons, each mark is crafted for legibility across social avatars, packaging, and digital touchpoints.',
    publishedDate: 'May 28, 2026',
    tools: ['Adobe Photoshop', 'Adobe Illustrator'],
    creativeFields: ['Logo Design'],
    behanceUrl: 'https://www.behance.net/gallery/250169273/Logos-and-Info-card',
    featured: true,
    order: 3,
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
        caption: 'The Humanity Coin — Geometric emblem paired with tracked sans-serif typography.',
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
        caption: 'Micro Sparkles — Retail mark integrating apparel and sparkle iconography.',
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
      'Tailored visual tone strictly to each client sector—ranging from crisp monochrome geometric marks to metallic luxury emblems.',
      'Ensured every mark scales cleanly down to social media profile avatars and expands crisply onto info-cards and print collateral.',
    ],
    seoTitle: 'Logos and Info-card — CraneBoost Portfolio',
    seoDescription:
      'Original brand marks, monograms, and info-cards designed by CraneBoost for growing businesses.',
  },
  {
    _id: 'project-flyer-aesthetics',
    title: 'Flyer & Aesthetics',
    slug: 'flyer-aesthetics',
    categories: ['Advertising Design', 'Social Media Design'],
    summary:
      'Commercial flyers, product labels, event announcements, and social promotional graphics crafted for high scroll-stopping clarity.',
    introduction:
      'This group of work showcases flyers and other aesthetics designed for brands. Spanning retail promotions, beauty and fragrance campaigns, product packaging labels, and formal event announcements, the 45-piece collection balances bold visual storytelling with clear call-to-action hierarchy.',
    publishedDate: 'May 28, 2026',
    tools: ['Adobe Photoshop'],
    creativeFields: ['Graphic Design', 'Illustration'],
    behanceUrl: 'https://www.behance.net/gallery/250168551/Flyer-Aesthetics',
    featured: true,
    order: 4,
    thumbnail: {
      url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/cf8826250168551.6a1876c9de991.png',
      alt: 'Event announcement flyer designed by CraneBoost with layered typography and metallic detail',
      aspect: 'portrait',
    },
    coverImage: {
      url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/cf8826250168551.6a1876c9de991.png',
      alt: 'Flyer & Aesthetics lead showcase poster',
      aspect: 'portrait',
    },
    gallery: [
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/cf8826250168551.6a1876c9de991.png',
        alt: 'Formal induction ceremony flyer with purple-magenta lighting and gold typography',
        aspect: 'portrait',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/4faae6250168551.6a1876c9dcb86.png',
        alt: 'Fragrance Collections promotional campaign flyer with studio product composition',
        aspect: 'portrait',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/218282250168551.6a1876c9da862.jpg',
        alt: 'Multi-purpose scented liquid soap packaging label design',
        aspect: 'portrait',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/5bcb0a250168551.6a1dc012d241d.png',
        alt: 'Square social media promotional graphic designed for brand visibility',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/25af7a250168551.6a1876c9db708.png',
        alt: 'Editorial promotional flyer with clear pricing and product framing',
        aspect: 'portrait',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/968285250168551.6a1876c9dc4ae.jpg',
        alt: 'Social media campaign graphic from the Flyer & Aesthetics collection',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/7751e2250168551.6a189f0b61d69.png',
        alt: 'Digital marketing flyer structured for mobile feed legibility',
        aspect: 'square',
      },
      {
        url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/972642250168551.6a189f0b63e19.png',
        alt: 'Commercial advertising visual from the CraneBoost Behance gallery',
        aspect: 'square',
      },
    ],
    designDecisions: [
      'Structured every promotional layout around immediate mobile readability—putting the core offer, product visual, and contact details in clear reading order.',
      'Adapted visual dimensions across square feeds (1:1), portrait stories/flyers (4:5), print packaging labels, and widescreen headers.',
    ],
    seoTitle: 'Flyer & Aesthetics — CraneBoost Advertising Design',
    seoDescription:
      'Commercial flyers, social media graphics, and product packaging aesthetics by CraneBoost.',
  },
  {
    _id: 'project-music-art-covers',
    title: 'Music Art Covers',
    slug: 'music-art-covers',
    categories: ['Creative Direction', 'Advertising Design'],
    summary:
      'Atmospheric album and single cover art created for independent recording artists and music labels.',
    introduction:
      'This group of work showcases music art covers designed for individuals and labels. Each 1:1 release cover translates an artist’s sound into a distinctive visual world using photo manipulation, dramatic lighting, custom illustration, and expressive display typography.',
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
      alt: 'Music Art Covers lead artwork LARMA EDEN',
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
      'Designed every square release sleeve to hold strong contrast and silhouette clarity even at small streaming-platform thumbnail sizes.',
      'Matched mood lighting, retouching, and custom display lettering to each track’s genre and emotional tone.',
    ],
    seoTitle: 'Music Art Covers — CraneBoost Creative Direction',
    seoDescription:
      'Original album and single cover art designed by CraneBoost for recording artists and labels.',
  },
  {
    _id: 'project-video-animations',
    title: 'Video & Animations',
    slug: 'video-animations',
    categories: ['Motion Graphics', 'Digital Campaigns'],
    summary:
      'Short-form brand animations, motion graphics, and commercial video edits built for social feeds and digital campaigns.',
    introduction:
      'This group of work showcases both video edits and animations for brands. Produced in Adobe After Effects, Illustrator, and CapCut, these motion pieces bring brand identities to life with tight pacing and clear visual storytelling. Watch the embedded reels below or open the full presentation directly on Behance.',
    publishedDate: 'May 28, 2026',
    tools: ['Adobe After Effects', 'Adobe Illustrator', 'CapCut'],
    creativeFields: ['Motion Graphics', 'Animation'],
    behanceUrl: 'https://www.behance.net/gallery/250164129/Video-Animations',
    featured: false,
    order: 6,
    thumbnail: {
      url: 'https://mir-s3-cdn-cf.behance.net/projects/404/443380250164129.Y3JvcCw4MDgsNjMyLDAsMA.jpg',
      alt: 'Video edits & Animations official Behance project cover for CraneBoost',
      aspect: 'landscape',
    },
    coverImage: {
      url: 'https://mir-s3-cdn-cf.behance.net/projects/404/443380250164129.Y3JvcCw4MDgsNjMyLDAsMA.jpg',
      alt: 'Video & Animations showcase cover',
      aspect: 'landscape',
    },
    gallery: [],
    videoEmbeds: [
      {
        title: 'Motion Reel 01 — Brand Animation',
        embedUrl:
          'https://www-ccv.adobe.io/v1/player/ccv/LzZsJFtc2kq/embed?api_key=behance1&bgcolor=%2303245A',
        description: 'Hosted on Behance / Adobe Media Player. Click play or view on Behance.',
      },
      {
        title: 'Motion Reel 02 — Video Edit & Motion Graphics',
        embedUrl:
          'https://www-ccv.adobe.io/v1/player/ccv/TwJPYVWPhvL/embed?api_key=behance1&bgcolor=%2303245A',
        description: 'Hosted on Behance / Adobe Media Player. Click play or view on Behance.',
      },
      {
        title: 'Motion Reel 03 — Campaign Animation',
        embedUrl:
          'https://www-ccv.adobe.io/v1/player/ccv/Iq2o6joVnJb/embed?api_key=behance1&bgcolor=%2303245A',
        description: 'Hosted on Behance / Adobe Media Player. Click play or view on Behance.',
      },
    ],
    designDecisions: [
      'Built clean 16:9 and social-ready motion rhythms engineered to hold attention within the first two seconds.',
      'Combined vector asset preparation in Illustrator with kinetic timing in After Effects and editorial finishing in CapCut.',
    ],
    seoTitle: 'Video & Animations — CraneBoost Motion Graphics',
    seoDescription:
      'Brand animations, 2D motion graphics, and commercial video edits by CraneBoost.',
  },
];

export const FALLBACK_SERVICES: ServiceItem[] = [
  {
    _id: 'service-social-media-management',
    title: 'Social Media Management',
    slug: 'social-media-management',
    category: 'Social Growth',
    shortSummary:
      'Consistent day-to-day publishing, visual coordination, and channel oversight built for active business growth.',
    description:
      'We take full creative and operational ownership of your brand’s social media calendar—planning, designing, writing captions, scheduling posts, and keeping your presence consistent so you can focus on running your business.',
    deliverables: [
      'Monthly content calendar & publishing schedule',
      'Platform-tailored post designs & captions',
      'Hashtag research & monthly performance reporting',
    ],
    enquiryLabel: 'Enquire about Social Media Management',
    order: 1,
    published: true,
  },
  {
    _id: 'service-social-media-strategy',
    title: 'Social Media Strategy',
    slug: 'social-media-strategy',
    category: 'Strategy',
    shortSummary:
      'Clear content pillars, audience positioning, and platform roadmaps tailored to your brand goals.',
    description:
      'Before designing a single post, we define what your brand stands for, who you are speaking to, and how every platform works together. You get a practical, repeatable strategy built around your real business objectives.',
    deliverables: [
      'Audience & competitor positioning audit',
      'Content pillars & brand voice framework',
      'Monthly roadmap & review consultations',
    ],
    enquiryLabel: 'Request a Strategy Proposal',
    order: 2,
    published: true,
  },
  {
    _id: 'service-graphic-design',
    title: 'Graphic Design',
    slug: 'graphic-design',
    category: 'Creative Design',
    shortSummary:
      'Polished flyers, info-cards, campaign graphics, packaging labels, and promotional visuals with strong visual hierarchy.',
    description:
      'Every visual piece represents your standard. We craft clean, scroll-stopping graphic design—from promotional flyers and announcement posters to packaging labels and release covers—aligned tightly with your brand identity.',
    deliverables: [
      'Promotional flyers & campaign layouts',
      'Social post templates & info-cards',
      'Product labels, posters & digital art',
    ],
    enquiryLabel: 'Start a Graphic Design Brief',
    order: 3,
    published: true,
  },
  {
    _id: 'service-motion-graphics',
    title: 'Motion Graphics',
    slug: 'motion-graphics',
    category: 'Motion & Video',
    shortSummary:
      'Short-form video edits, 2D animations, and kinetic brand pieces built to hold attention across modern feeds.',
    description:
      'Motion elevates how audiences experience your brand. Using After Effects, Premiere Pro, Illustrator, and CapCut, we turn static brand elements and client-supplied footage into crisp reels, explainers, and animated promos.',
    deliverables: [
      'Short-form social video edits (TikTok, Reels, Shorts)',
      '2D brand animations & animated typography',
      'Promotional product and launch motion cuts',
    ],
    enquiryLabel: 'Discuss a Motion Project',
    order: 4,
    published: true,
  },
  {
    _id: 'service-content-creation',
    title: 'Content Creation',
    slug: 'content-creation',
    category: 'Creative Design',
    shortSummary:
      'End-to-end visual content packs, stories, carousels, and copywriting crafted for regular audience engagement.',
    description:
      'We produce cohesive monthly libraries of visual posts, stories, and edited short videos paired with thoughtful captions—ensuring your brand shows up with clarity and purpose every week.',
    deliverables: [
      'Branded graphic posts & multi-slide carousels',
      'Stories & short-form vertical content edits',
      'Copywriting & structured campaign themes',
    ],
    enquiryLabel: 'Request Content Creation',
    order: 5,
    published: true,
  },
  {
    _id: 'service-brand-identity-design',
    title: 'Brand Identity Design',
    slug: 'brand-identity-design',
    category: 'Branding',
    shortSummary:
      'Distinctive logos, colour palettes, typography systems, and brand collateral that make your business unmistakable.',
    description:
      'We build cohesive visual identities from the ground up—combining custom logo design, colour direction, typography pairing, and real-world templates so every customer touchpoint feels unified and credible.',
    deliverables: [
      'Primary & secondary logo suite',
      'Brand colour & typography direction',
      'Info-cards & social profile visual kit',
    ],
    enquiryLabel: 'Build Your Brand Identity',
    order: 6,
    published: true,
  },
  {
    _id: 'service-advertising-creatives',
    title: 'Advertising Creatives',
    slug: 'advertising-creatives',
    category: 'Paid Media',
    shortSummary:
      'Conversion-focused ad visuals, campaign variations, and Facebook & Instagram ad management support.',
    description:
      'Paid campaigns perform best when the creative stops the scroll and communicates the offer in seconds. We design high-clarity static and motion ad creatives and manage Facebook and Instagram ad setup alongside your strategy.',
    deliverables: [
      'Static & short-video ad creative sets',
      'Offer-focused headline & visual hierarchy',
      'Facebook & Instagram campaign management (ad spend separate)',
    ],
    enquiryLabel: 'Request Ad Creatives',
    order: 7,
    published: true,
  },
  {
    _id: 'service-social-media-account-management',
    title: 'Social Media Account Management',
    slug: 'social-media-account-management',
    category: 'Social Growth',
    shortSummary:
      'Profile setup, bio optimisation, weekday comment and message responsiveness, and ongoing account stewardship.',
    description:
      'Beyond publishing, active presence requires attentive stewardship. We handle professional profile setup, visual alignment, weekday comment and inbox management, and structured reporting to keep your channels responsive and well-managed.',
    deliverables: [
      'Profile optimisation & branded visual setup',
      'Weekday comment & direct message management',
      'Scheduled reporting & account health oversight',
    ],
    enquiryLabel: 'Enquire about Account Management',
    order: 8,
    published: true,
  },
];

export const FALLBACK_PRICING_PACKAGES: PricingPackage[] = [
  {
    _id: 'package-starter',
    name: 'Starter',
    slug: 'starter',
    priceDisplay: '₦50,000',
    billingPeriod: '/month',
    recommended: false,
    description: 'Perfect for small businesses getting started on social media.',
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
    ctaLabel: 'Get Started',
    order: 1,
    published: true,
  },
  {
    _id: 'package-growth',
    name: 'Growth',
    slug: 'growth',
    priceDisplay: '₦90,000',
    billingPeriod: '/month',
    badge: 'Recommended',
    recommended: true,
    description: 'Ideal for growing businesses looking to increase visibility and engagement.',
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
    ctaLabel: 'Get Started',
    order: 2,
    published: true,
  },
  {
    _id: 'package-premium',
    name: 'Premium',
    slug: 'premium',
    priceDisplay: '₦150,000',
    billingPeriod: '/month',
    recommended: false,
    description: 'Designed for established brands seeking comprehensive social media management.',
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
    ctaLabel: 'Get Started',
    order: 3,
    published: true,
  },
];

export const FALLBACK_PRICING_SETTINGS: PricingSettings = {
  sectionTitle: 'Social Media Management Packages',
  subtitle:
    'Choose the right package to build your online presence, engage your audience, and grow your business.',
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
    'Advertising budgets are paid separately by clients.',
    'Photography and on-location filming are quoted separately.',
    'Each content item includes one revision.',
    'Monthly post counts refer to total content pieces, which may be adapted across platforms.',
    'Short video editing uses client-supplied footage.',
  ],
  ctaHeading: 'Ready to grow your brand?',
  ctaText: 'Choose a CraneBoost package and let us handle your social media presence.',
  ctaButtonLabel: 'Get Started',
};

export const FALLBACK_HOMEPAGE: HomepageData = {
  seoTitle: 'CraneBoost — Creative Design & Social Media Management Studio',
  seoDescription:
    'Creative work. Strategic thinking. Social growth. CraneBoost partners with brands to build distinctive visual identities and consistent social media presence.',
  sections: [
    {
      _key: 'sec-hero',
      sectionType: 'hero',
      enabled: true,
      layoutVariant: 'editorial',
      eyebrow: 'Social Media Management & Creative Design Studio',
      heading: 'Creative work. Strategic thinking. Social growth.',
      subheading:
        'CraneBoost partners with ambitious businesses to craft distinctive brand identities, scroll-stopping visual campaigns, and consistent social media management.',
      primaryCtaLabel: 'Start a Project',
      primaryCtaHref: '/contact',
      secondaryCtaLabel: 'Explore Our Work',
      secondaryCtaHref: '/work',
      heroImages: [
        {
          url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/94112f250097091.6a16e87cee91e.jpg',
          alt: 'CraneBoost Brand Identity Designs showcase visual',
          caption: 'Brand Identity Designs',
          aspect: 'square',
        },
        {
          url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/18c558250170055.6a187d3b3b7b6.jpg',
          alt: 'LARMA — EDEN music art cover designed by CraneBoost',
          caption: 'Music Art Covers',
          aspect: 'square',
        },
        {
          url: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/493907250169273.6a189e5f7d8df.jpg',
          alt: 'The Humanity Coin brand logo designed by CraneBoost',
          caption: 'Logos & Info-card',
          aspect: 'square',
        },
      ],
    },
    {
      _key: 'sec-selected-work',
      sectionType: 'selectedWork',
      enabled: true,
      layoutVariant: 'editorial',
      eyebrow: 'Selected Work',
      heading: 'Real client work built for clarity and presence.',
      subheading:
        'Every project below comes directly from our official Behance portfolio—spanning brand systems, logos, advertising flyers, music covers, and motion.',
      primaryCtaLabel: 'View All Projects',
      primaryCtaHref: '/work',
      featuredProjectSlugs: [
        'brand-identity-designs',
        'logos-and-info-card',
        'flyer-aesthetics',
        'music-art-covers',
      ],
    },
    {
      _key: 'sec-what-we-do',
      sectionType: 'whatWeDo',
      enabled: true,
      layoutVariant: 'minimal',
      eyebrow: 'What We Do',
      heading: 'Design craftsmanship paired with active social strategy.',
      subheading:
        'Brands do not just need a look—they need a disciplined creative partner managing how they appear across every touchpoint.',
      primaryCtaLabel: 'Explore All Services & Packages',
      primaryCtaHref: '/services',
    },
    {
      _key: 'sec-why-craneboost',
      sectionType: 'whyCraneBoost',
      enabled: true,
      layoutVariant: 'split',
      eyebrow: 'Why CraneBoost',
      heading: 'We bridge the gap between aesthetics and consistent execution.',
      body: 'By combining professional art direction with active social media management, we ensure your brand maintains a cohesive voice across every post, campaign, and customer touchpoint. As an incorporated studio (CRANEBOOST LIMITED, RC: 8173314), our work is built on accountability, precision, and clear communication.',
      primaryCtaLabel: 'About CraneBoost',
      primaryCtaHref: '/about',
      points: [
        {
          number: '01',
          title: 'Founder-Led Art Direction',
          description:
            'Direct senior creative oversight on every identity, campaign graphic, and motion asset—no hand-offs to generic templates.',
        },
        {
          number: '02',
          title: 'Unified Visual & Social Systems',
          description:
            'Your logos, flyers, video edits, captions, and posting cadence work together as one recognizable brand language.',
        },
        {
          number: '03',
          title: 'Corporate Accountability',
          description:
            'Fully incorporated in Nigeria (RC: 8173314) with transparent monthly packages, clear deliverables, and dependable timelines.',
        },
      ],
    },
    {
      _key: 'sec-our-approach',
      sectionType: 'ourApproach',
      enabled: true,
      layoutVariant: 'editorial',
      eyebrow: 'Our Approach',
      heading: 'Structured creative process from first brief to monthly publishing.',
      subheading:
        'Clear stages keep expectations aligned, revisions purposeful, and brand quality consistent week after week.',
      points: [
        {
          number: '01',
          title: 'Discover & Position',
          description:
            'We study your business, audience, platforms, and competitors to establish clear messaging and visual direction.',
        },
        {
          number: '02',
          title: 'Direct & Design',
          description:
            'We craft the core identity assets, visual systems, flyers, and short-form video edits tailored to your channels.',
        },
        {
          number: '03',
          title: 'Plan & Publish',
          description:
            'We pair visual assets with researched captions, hashtags, and structured content calendars scheduled on time.',
        },
        {
          number: '04',
          title: 'Manage & Refine',
          description:
            'We stay active across weekday engagement, deliver performance reports, and evolve strategy with every cycle.',
        },
      ],
    },
    {
      _key: 'sec-featured-projects',
      sectionType: 'featuredProjects',
      enabled: true,
      layoutVariant: 'dark',
      eyebrow: 'Studio Spotlight',
      heading: 'Inside the studio & motion craft.',
      subheading:
        'Explore our studio brand presentation alongside our motion graphics and video editing reels.',
      featuredProjectSlugs: ['inside-craneboost', 'video-animations'],
      primaryCtaLabel: 'Open Full Behance Portfolio',
      primaryCtaHref: 'https://www.behance.net/cranebostudios',
    },
    {
      _key: 'sec-pricing',
      sectionType: 'pricing',
      enabled: true,
      layoutVariant: 'editorial',
      eyebrow: 'Transparent Pricing',
      heading: 'Social Media Management Packages',
      subheading:
        'Choose the right package to build your online presence, engage your audience, and grow your business.',
    },
    {
      _key: 'sec-testimonials',
      sectionType: 'testimonials',
      enabled: true,
      layoutVariant: 'minimal',
      eyebrow: 'Client Feedback',
      heading: 'Verified client perspectives.',
    },
    {
      _key: 'sec-enquiry-cta',
      sectionType: 'enquiryCta',
      enabled: true,
      layoutVariant: 'dark',
      eyebrow: 'Start a Project',
      heading: 'Let’s create something meaningful for your brand.',
      subheading:
        'Tell us what you are building—whether you need a brand identity, campaign creatives, or monthly social media management.',
      primaryCtaLabel: 'Start a Project',
      primaryCtaHref: '/contact',
      secondaryCtaLabel: 'Message on Telegram',
      secondaryCtaHref: 'https://t.me/+2348161545269',
    },
  ],
};

export const FALLBACK_ABOUT_PAGE: AboutPageData = {
  eyebrow: 'About CraneBoost',
  headline: 'Visual craftsmanship meets strategic social media leadership.',
  introduction:
    'CraneBoost is a founder-led social media management and creative design studio based in Lagos, Nigeria. Founded to unite strategic brand positioning with disciplined visual execution, we act as a dependable creative partner for startups, entrepreneurs, and growing businesses.',
  founderName: 'Favour Ajayi',
  founderRole: 'Founder, Senior Creative Designer & Social Media Manager',
  founderBio:
    'I am a multidisciplinary designer and social media manager dedicated to crafting visual systems at the crossroads of culture, emotion, and aesthetics. Beyond design, I manage digital presence for brands and companies, using storytelling to navigate identities and find the right balance between enduring values and constant change.',
  founderPortrait: {
    url: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/c81f92250213987.6a22ece94a905.jpg',
    alt: 'Favour Ajayi — Founder of CraneBoost from Inside Craneboost presentation',
    aspect: 'wide',
  },
  incorporationNote:
    'CraneBoost is a fully incorporated entity in Nigeria — CRANEBOOST LIMITED (RC: 8173314) — built on creative excellence and corporate accountability.',
  philosophyHeading: 'Creative Philosophy',
  philosophyBody:
    'We craft identities that move—striking a deliberate balance between the polished and the raw, while always remaining functional. Every visual choice is grounded in clarity, strong typography, and cohesive storytelling so brands earn trust at first glance.',
  approachHeading: 'How We Work With Clients',
  approachPoints: [
    {
      title: 'Ecosystem Thinking',
      description:
        'Brands do not just need an isolated flyer or logo—they need a partner that keeps identity, content, captions, and channel management aligned.',
    },
    {
      title: 'Clarity Over Noise',
      description:
        'We strip away visual clutter so your offer, story, and brand signature stand out naturally across mobile feeds and digital touchpoints.',
    },
    {
      title: 'Dependable Delivery',
      description:
        'Structured planning, defined deliverables, transparent Naira pricing packages, and responsive communication via email and Telegram.',
    },
  ],
  edgeHeading: 'The CraneBoost Edge',
  edgeBody:
    'We bridge the gap between aesthetics and results. By combining professional art direction with active social media management, we ensure your brand maintains a cohesive voice across every touchpoint. Our approach is built on accountability, precision, and a deep understanding of what makes a brand thrive in the digital age.',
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
  ctaHeading: 'Ready to build a stronger digital presence?',
  ctaText:
    'Share your goals with CraneBoost and we will put together a clear creative or social media management plan for your brand.',
  ctaButtonLabel: 'Work With Us',
};

// Strictly empty by default — never populate with fabricated testimonials.
// Owner can publish verified client feedback anytime from Sanity Studio.
export const FALLBACK_TESTIMONIALS: TestimonialItem[] = [];
