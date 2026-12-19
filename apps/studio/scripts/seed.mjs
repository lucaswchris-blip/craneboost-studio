/**
 * CraneBoost Sanity CMS Seed Script
 * Populates Global Settings, Official Logos, Homepage Sections, About Page,
 * all 6 verified Behance Portfolio Projects, all 8 Services, and the
 * Social Media Management Packages (Starter / Growth / Premium + Add-ons + Notes).
 * Leaves Verified Testimonials completely empty (no fabricated testimonials).
 *
 * Usage:
 *   SANITY_STUDIO_PROJECT_ID=xxx SANITY_WRITE_TOKEN=sk... npm run seed:cms
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@sanity/client';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '../../..');

// Load .env from apps/studio/.env if present
const envPath = path.resolve(__dirname, '../.env');
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq > 0) {
      const k = trimmed.slice(0, eq).trim();
      const v = trimmed.slice(eq + 1).trim();
      if (!process.env[k]) process.env[k] = v;
    }
  }
}

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || process.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.SANITY_STUDIO_DATASET || process.env.PUBLIC_SANITY_DATASET || 'production';
const token = process.env.SANITY_WRITE_TOKEN;

if (!projectId || projectId === 'your_sanity_project_id') {
  console.error('Error: Set SANITY_STUDIO_PROJECT_ID before running the seed script.');
  process.exit(1);
}
if (!token) {
  console.error('Error: Set SANITY_WRITE_TOKEN (Editor/Write token from sanity.io/manage) before seeding.');
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: '2025-03-01',
  token,
  useCdn: false,
});

async function uploadLocalImage(relPath, filename) {
  const absPath = path.join(repoRoot, relPath);
  if (!fs.existsSync(absPath)) return null;
  const asset = await client.assets.upload('image', fs.createReadStream(absPath), { filename });
  return { _type: 'image', asset: { _type: 'reference', _ref: asset._id } };
}

async function uploadRemoteImage(url, filename) {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const buffer = Buffer.from(await res.arrayBuffer());
    const asset = await client.assets.upload('image', buffer, { filename });
    return { _type: 'image', asset: { _type: 'reference', _ref: asset._id } };
  } catch (err) {
    console.warn(`Skipped uploading remote image ${url}:`, err.message);
    return null;
  }
}

async function seed() {
  console.log(`Seeding CraneBoost Sanity dataset (${projectId}/${dataset})...`);

  const logoCobalt = await uploadLocalImage(
    'brand-assets/craneboost-logo-cobalt.png',
    'craneboost-logo-cobalt.png',
  );
  const logoWhite = await uploadLocalImage(
    'brand-assets/craneboost-logo-white.png',
    'craneboost-logo-white.png',
  );
  const favicon = await uploadLocalImage('apps/web/public/favicon.png', 'craneboost-favicon.png');
  const ogImage = await uploadLocalImage('apps/web/public/images/og-default.png', 'craneboost-og.png');

  await client.createOrReplace({
    _id: 'siteSettings',
    _type: 'siteSettings',
    brandName: 'CraneBoost',
    legalEntity: 'CRANEBOOST LIMITED',
    cacNumber: 'RC: 8173314',
    location: 'Lagos, Nigeria',
    ...(logoCobalt ? { logoCobalt } : {}),
    ...(logoWhite ? { logoWhite } : {}),
    ...(favicon ? { favicon } : {}),
    ...(ogImage ? { seoOgImage: ogImage } : {}),
    accentToken: 'cobalt',
    contactEmail: 'info@craneboost.com',
    telegramNumber: '+234 816 154 5269',
    telegramUrl: 'https://t.me/+2348161545269',
    tiktokHandle: '@craneboostltd',
    tiktokUrl: 'https://www.tiktok.com/@craneboostltd',
    behanceUrl: 'https://www.behance.net/cranebostudios',
    studioUrl: 'https://studio.craneboost.studio',
    navigation: [
      { _key: 'nav-home', label: 'Home', href: '/' },
      { _key: 'nav-work', label: 'Work', href: '/work' },
      { _key: 'nav-services', label: 'Services', href: '/services' },
      { _key: 'nav-about', label: 'About', href: '/about' },
      { _key: 'nav-contact', label: 'Contact', href: '/contact' },
    ],
    footerTagline:
      'A founder-led social media management and creative design studio helping brands build clear, consistent digital presence.',
    footerLegalNote: 'CRANEBOOST LIMITED (RC: 8173314) · Lagos, Nigeria',
    seoDefaultTitle: 'CraneBoost — Social Media Management & Creative Design Studio',
    seoDefaultDescription:
      'CraneBoost is a creative design and social media management studio helping businesses grow through brand identity, visual design, motion graphics, and strategic digital presence.',
  });
  console.log('✓ Global Website Settings seeded');

  const projectsSeed = [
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
      coverUrl: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/94112f250097091.6a16e87cee91e.jpg',
      coverAlt: 'CraneBoost campaign visual reading Reliability you can bank on',
      gallery: [
        ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/94112f250097091.6a16e87cee91e.jpg', 'CraneBoost Reliability you can bank on campaign flyer', 'square'],
        ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/3fd624250097091.6a16e87ce434d.jpg', 'CraneBoost seasonal campaign visual', 'square'],
        ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/22c383250097091.6a16e87ce5a87.jpg', 'CraneBoost social media graphic', 'square'],
        ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/63f15c250097091.6a16e87ce9c32.jpg', 'CraneBoost product positioning flyer', 'square'],
        ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/53c696250097091.6a16e87cec03f.jpg', 'CraneBoost weekday engagement graphic', 'square'],
        ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/0dfc4b250097091.6a16e87cee48b.jpg', 'CraneBoost weekend campaign visual', 'square'],
      ],
      designDecisions: [
        'Anchored every graphic in a disciplined Cobalt Blue (#004AAD), Midnight Navy (#03245A), and Sky Mist (#E6F4FF) palette for immediate feed recognition.',
        'Paired tight-tracked bold geometric headlines with expressive script accents and consistent bottom-left contact architecture.',
      ],
    },
    {
      _id: 'project-inside-craneboost',
      title: 'Inside Craneboost',
      slug: 'inside-craneboost',
      categories: ['Creative Direction', 'Brand Identity'],
      summary:
        'Studio brand presentation outlining CraneBoost’s philosophy, capabilities, tool stack, incorporation, and visual direction.',
      introduction:
        'CraneBoost is a founder-led brand focused on helping businesses build a stronger digital presence through strategic social media management, content creation, branding, and creative design.',
      publishedDate: 'May 29, 2026',
      tools: ['Adobe Photoshop'],
      creativeFields: ['Art Direction', 'Graphic Design'],
      behanceUrl: 'https://www.behance.net/gallery/250213987/Inside-Craneboost',
      featured: true,
      order: 2,
      coverUrl: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/9eff4a250213987.6a19a159dff8c.jpg',
      coverAlt: 'Inside Craneboost studio presentation cover slide',
      gallery: [
        ['https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/9eff4a250213987.6a19a159dff8c.jpg', 'Inside Craneboost Slide 1 — What we do', 'wide'],
        ['https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/c81f92250213987.6a22ece94a905.jpg', 'Inside Craneboost Slide 2 — Founder Favour Ajayi', 'wide'],
        ['https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/e2e5f0250213987.6a19c32c614a7.jpg', 'Inside Craneboost Slide 3 — Core disciplines', 'wide'],
        ['https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/f4a234250213987.6a19c32c61c8f.jpg', 'Inside Craneboost Slide 4 — Incorporation RC 8173314', 'wide'],
        ['https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/59410a250213987.6a19c32c63474.jpg', 'Inside Craneboost Slide 5 — Tool stack', 'wide'],
        ['https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/4be9ae250213987.6a19c60643cbf.jpg', 'Inside Craneboost Slide 7 — The Craneboost Edge', 'wide'],
      ],
      designDecisions: [
        'Used an unornamented pure-white editorial canvas with tight-tracked neo-grotesque typography so every statement reads with clarity.',
        'Balanced generous negative space with structured 2:1 widescreen slide framing.',
      ],
    },
    {
      _id: 'project-logos-and-info-card',
      title: 'Logos and Info-card',
      slug: 'logos-and-info-card',
      categories: ['Brand Identity'],
      summary:
        'A curated collection of bespoke brand marks, wordmarks, and identity info-cards crafted across tech, fashion, beauty, and retail.',
      introduction:
        'This group of work showcases the logos and info-card designed for brands. From CraneBoost’s own brush-script mark to geometric tokens and luxury emblems, each mark is crafted for clarity at every size.',
      publishedDate: 'May 28, 2026',
      tools: ['Adobe Photoshop', 'Adobe Illustrator'],
      creativeFields: ['Logo Design'],
      behanceUrl: 'https://www.behance.net/gallery/250169273/Logos-and-Info-card',
      featured: true,
      order: 3,
      coverUrl: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/c5878b250169273.6a187a0b97028.png',
      coverAlt: 'CraneBoost official white script logo mark centered on solid Cobalt Blue',
      gallery: [
        ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/c5878b250169273.6a187a0b97028.png', 'CraneBoost official brand mark on Cobalt Blue', 'square'],
        ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/493907250169273.6a189e5f7d8df.jpg', 'The Humanity Coin geometric emblem', 'square'],
        ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/871074250169273.6a187a0b99426.jpg', 'Bells Gadget Stores monochrome emblem', 'square'],
        ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/6e9934250169273.6a187a0b99deb.jpg', 'Wigged by Betty gold medallion emblem', 'square'],
        ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/01dcce250169273.6a189e5f7ddf9.jpg', 'Gems Galore line-art identity', 'square'],
        ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/8dced7250169273.6a187a0b97c74.jpg', 'Micro Sparkles brand mark', 'square'],
      ],
      designDecisions: [
        'Tailored visual tone strictly to each client sector—ranging from crisp monochrome geometric marks to metallic luxury emblems.',
      ],
    },
    {
      _id: 'project-flyer-aesthetics',
      title: 'Flyer & Aesthetics',
      slug: 'flyer-aesthetics',
      categories: ['Advertising Design', 'Social Media Design'],
      summary:
        'Commercial flyers, product labels, event announcements, and social promotional graphics crafted for high scroll-stopping clarity.',
      introduction:
        'This group of work showcases flyers and other aesthetics designed for brands—spanning retail promotions, fragrance campaigns, product labels, and formal event announcements.',
      publishedDate: 'May 28, 2026',
      tools: ['Adobe Photoshop'],
      creativeFields: ['Graphic Design', 'Illustration'],
      behanceUrl: 'https://www.behance.net/gallery/250168551/Flyer-Aesthetics',
      featured: true,
      order: 4,
      coverUrl: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/cf8826250168551.6a1876c9de991.png',
      coverAlt: 'Event announcement flyer designed by CraneBoost',
      gallery: [
        ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/cf8826250168551.6a1876c9de991.png', 'Formal ceremony announcement flyer', 'portrait'],
        ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/4faae6250168551.6a1876c9dcb86.png', 'Fragrance Collections promotional campaign flyer', 'portrait'],
        ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/218282250168551.6a1876c9da862.jpg', 'Multi-purpose scented liquid soap packaging label', 'portrait'],
        ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/5bcb0a250168551.6a1dc012d241d.png', 'Square social promotional graphic', 'square'],
        ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/7751e2250168551.6a189f0b61d69.png', 'Digital marketing social graphic', 'square'],
      ],
      designDecisions: [
        'Structured every promotional layout around immediate mobile readability—putting the core offer, product visual, and contact details in clear reading order.',
      ],
    },
    {
      _id: 'project-music-art-covers',
      title: 'Music Art Covers',
      slug: 'music-art-covers',
      categories: ['Creative Direction', 'Advertising Design'],
      summary:
        'Atmospheric album and single cover art created for independent recording artists and music labels.',
      introduction:
        'This group of work showcases music art covers designed for individuals and labels, blending portrait compositing, illustration, lighting, and custom lettering.',
      publishedDate: 'May 28, 2026',
      tools: ['Adobe Photoshop'],
      creativeFields: ['Graphic Design', 'Illustration'],
      behanceUrl: 'https://www.behance.net/gallery/250170055/Music-Art-Covers',
      featured: true,
      order: 5,
      coverUrl: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/18c558250170055.6a187d3b3b7b6.jpg',
      coverAlt: 'LARMA EDEN music art cover by CraneBoost',
      gallery: [
        ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/18c558250170055.6a187d3b3b7b6.jpg', 'LARMA — EDEN cover art', 'square'],
        ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/35402a250170055.6a187d3b3bc72.jpg', 'Labans ft Ehiz Ogie — Ease Your Mind cover art', 'square'],
        ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/b9d3a8250170055.6a187d3b3d1ff.jpg', 'BISI — Tyrant cover art', 'square'],
        ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/66ff18250170055.6a187d3b3d69f.jpg', 'Vedo — Body cover art (Designed by Regzy)', 'square'],
        ['https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/90f8e2250170055.6a187d3b3db18.jpg', 'Victor Aderoju — Ade Ori cover art', 'square'],
      ],
      designDecisions: [
        'Designed every square release sleeve to hold strong contrast and silhouette clarity even at streaming-platform thumbnail sizes.',
      ],
    },
    {
      _id: 'project-video-animations',
      title: 'Video & Animations',
      slug: 'video-animations',
      categories: ['Motion Graphics', 'Digital Campaigns'],
      summary:
        'Short-form brand animations, motion graphics, and commercial video edits built for social feeds and digital campaigns.',
      introduction:
        'This group of work showcases both video edits and animations for brands, created with Adobe After Effects, Illustrator, and CapCut.',
      publishedDate: 'May 28, 2026',
      tools: ['Adobe After Effects', 'Adobe Illustrator', 'CapCut'],
      creativeFields: ['Motion Graphics', 'Animation'],
      behanceUrl: 'https://www.behance.net/gallery/250164129/Video-Animations',
      featured: false,
      order: 6,
      coverUrl: 'https://mir-s3-cdn-cf.behance.net/projects/404/443380250164129.Y3JvcCw4MDgsNjMyLDAsMA.jpg',
      coverAlt: 'Video edits and Animations cover',
      gallery: [],
      videoEmbeds: [
        {
          _key: 'vid-1',
          title: 'Motion Reel 01 — Brand Animation',
          embedUrl: 'https://www-ccv.adobe.io/v1/player/ccv/LzZsJFtc2kq/embed?api_key=behance1&bgcolor=%2303245A',
          description: 'Hosted on Behance / Adobe Media Player.',
        },
        {
          _key: 'vid-2',
          title: 'Motion Reel 02 — Video Edit & Motion Graphics',
          embedUrl: 'https://www-ccv.adobe.io/v1/player/ccv/TwJPYVWPhvL/embed?api_key=behance1&bgcolor=%2303245A',
          description: 'Hosted on Behance / Adobe Media Player.',
        },
        {
          _key: 'vid-3',
          title: 'Motion Reel 03 — Campaign Animation',
          embedUrl: 'https://www-ccv.adobe.io/v1/player/ccv/Iq2o6joVnJb/embed?api_key=behance1&bgcolor=%2303245A',
          description: 'Hosted on Behance / Adobe Media Player.',
        },
      ],
      designDecisions: [
        'Built clean 16:9 and social-ready motion rhythms engineered to hold attention within the first two seconds.',
      ],
    },
  ];

  for (const p of projectsSeed) {
    const uploadedCover = await uploadRemoteImage(p.coverUrl, `${p.slug}-cover.webp`);
    const galleryDocs = [];
    for (let i = 0; i < p.gallery.length; i++) {
      const [gUrl, gAlt, gAspect] = p.gallery[i];
      const uploaded = await uploadRemoteImage(gUrl, `${p.slug}-slide-${i + 1}.webp`);
      if (uploaded) {
        galleryDocs.push({
          ...uploaded,
          _key: `gal-${i + 1}`,
          alt: gAlt,
          aspect: gAspect,
          externalUrl: gUrl,
        });
      }
    }
    await client.createOrReplace({
      _id: p._id,
      _type: 'project',
      title: p.title,
      slug: { _type: 'slug', current: p.slug },
      categories: p.categories,
      summary: p.summary,
      introduction: p.introduction,
      publishedDate: p.publishedDate,
      tools: p.tools,
      creativeFields: p.creativeFields,
      behanceUrl: p.behanceUrl,
      featured: p.featured,
      order: p.order,
      ...(uploadedCover ? { thumbnail: { ...uploadedCover, alt: p.coverAlt }, coverImage: { ...uploadedCover, alt: p.coverAlt } } : {}),
      thumbnailExternalUrl: p.coverUrl,
      coverExternalUrl: p.coverUrl,
      gallery: galleryDocs,
      videoEmbeds: p.videoEmbeds || [],
      designDecisions: p.designDecisions,
    });
    console.log(`✓ Project seeded: ${p.title}`);
  }

  // Services
  const servicesSeed = [
    ['service-social-media-management', 'Social Media Management', 'Social Growth', 'Consistent day-to-day publishing, visual coordination, and channel oversight built for active business growth.', 'We take full creative and operational ownership of your brand’s social media calendar—planning, designing, writing captions, scheduling posts, and keeping your presence consistent.', ['Monthly content calendar & publishing schedule', 'Platform-tailored post designs & captions', 'Hashtag research & monthly performance reporting'], 'Enquire about Social Media Management', 1],
    ['service-social-media-strategy', 'Social Media Strategy', 'Strategy', 'Clear content pillars, audience positioning, and platform roadmaps tailored to your brand goals.', 'Before designing a single post, we define what your brand stands for, who you are speaking to, and how every platform works together.', ['Audience & competitor positioning audit', 'Content pillars & brand voice framework', 'Monthly roadmap & review consultations'], 'Request a Strategy Proposal', 2],
    ['service-graphic-design', 'Graphic Design', 'Creative Design', 'Polished flyers, info-cards, campaign graphics, packaging labels, and promotional visuals with strong visual hierarchy.', 'We craft clean, scroll-stopping graphic design—from promotional flyers and announcement posters to packaging labels and release covers.', ['Promotional flyers & campaign layouts', 'Social post templates & info-cards', 'Product labels, posters & digital art'], 'Start a Graphic Design Brief', 3],
    ['service-motion-graphics', 'Motion Graphics', 'Motion & Video', 'Short-form video edits, 2D animations, and kinetic brand pieces built to hold attention across modern feeds.', 'Using After Effects, Premiere Pro, Illustrator, and CapCut, we turn static brand elements and client-supplied footage into crisp reels and animated promos.', ['Short-form social video edits', '2D brand animations & kinetic typography', 'Promotional product & launch cuts'], 'Discuss a Motion Project', 4],
    ['service-content-creation', 'Content Creation', 'Creative Design', 'End-to-end visual content packs, stories, carousels, and copywriting crafted for regular audience engagement.', 'We produce cohesive monthly libraries of visual posts, stories, and edited short videos paired with thoughtful captions.', ['Branded graphic posts & carousels', 'Stories & short-form vertical edits', 'Copywriting & structured campaign themes'], 'Request Content Creation', 5],
    ['service-brand-identity-design', 'Brand Identity Design', 'Branding', 'Distinctive logos, colour palettes, typography systems, and brand collateral that make your business unmistakable.', 'We build cohesive visual identities from the ground up—combining custom logo design, colour direction, typography pairing, and real-world templates.', ['Primary & secondary logo suite', 'Brand colour & typography direction', 'Info-cards & social profile visual kit'], 'Build Your Brand Identity', 6],
    ['service-advertising-creatives', 'Advertising Creatives', 'Paid Media', 'Conversion-focused ad visuals, campaign variations, and Facebook & Instagram ad management support.', 'We design high-clarity static and motion ad creatives and manage Facebook and Instagram ad setup alongside your strategy.', ['Static & short-video ad creative sets', 'Offer-focused headline hierarchy', 'Facebook & Instagram ad management (ad spend separate)'], 'Request Ad Creatives', 7],
    ['service-social-media-account-management', 'Social Media Account Management', 'Social Growth', 'Profile setup, bio optimisation, weekday comment and message responsiveness, and ongoing account stewardship.', 'We handle professional profile setup, visual alignment, weekday comment and inbox management, and structured reporting.', ['Profile optimisation & branded setup', 'Weekday comment & message management', 'Scheduled reporting & account oversight'], 'Enquire about Account Management', 8],
  ];

  for (const [id, title, category, shortSummary, description, deliverables, enquiryLabel, order] of servicesSeed) {
    await client.createOrReplace({
      _id: id,
      _type: 'service',
      title,
      slug: { _type: 'slug', current: id.replace('service-', '') },
      category,
      shortSummary,
      description,
      deliverables,
      enquiryLabel,
      order,
      published: true,
    });
  }
  console.log('✓ 8 Services seeded');

  // Pricing Packages
  const packagesSeed = [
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

  for (const pkg of packagesSeed) {
    await client.createOrReplace({
      ...pkg,
      _type: 'pricingPackage',
      slug: { _type: 'slug', current: pkg.slug },
    });
  }

  await client.createOrReplace({
    _id: 'pricingSettings',
    _type: 'pricingSettings',
    sectionTitle: 'Social Media Management Packages',
    subtitle:
      'Choose the right package to build your online presence, engage your audience, and grow your business.',
    addOnsTitle: 'Optional Add-Ons',
    addOns: [
      { _key: 'ao-1', title: 'Additional platform', price: '₦20,000/month' },
      { _key: 'ao-2', title: 'Extra graphic design', price: '₦3,000/post' },
      { _key: 'ao-3', title: 'Extra short video editing', price: '₦7,500/video' },
      { _key: 'ao-4', title: 'Social media account setup', price: '₦15,000 one-time' },
      { _key: 'ao-5', title: 'Ad management for Starter and Growth', price: '₦20,000/month' },
      { _key: 'ao-6', title: 'Brand identity design', price: 'From ₦35,000' },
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
  });
  console.log('✓ Pricing packages, add-ons & notes seeded');

  // Homepage Singleton
  await client.createOrReplace({
    _id: 'homepage',
    _type: 'homepage',
    seoTitle: 'CraneBoost — Creative Design & Social Media Management Studio',
    seoDescription:
      'Creative work. Strategic thinking. Social growth. CraneBoost partners with brands to build distinctive visual identities and consistent social media presence.',
    sections: [
      {
        _key: 'sec-hero',
        _type: 'homepageSection',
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
      },
      {
        _key: 'sec-selected-work',
        _type: 'homepageSection',
        sectionType: 'selectedWork',
        enabled: true,
        layoutVariant: 'editorial',
        eyebrow: 'Selected Work',
        heading: 'Real client work built for clarity and presence.',
        subheading:
          'Every project below comes directly from our official Behance portfolio—spanning brand systems, logos, advertising flyers, music covers, and motion.',
        primaryCtaLabel: 'View All Projects',
        primaryCtaHref: '/work',
        featuredProjects: [
          { _key: 'fp-1', _type: 'reference', _ref: 'project-brand-identity-designs' },
          { _key: 'fp-2', _type: 'reference', _ref: 'project-logos-and-info-card' },
          { _key: 'fp-3', _type: 'reference', _ref: 'project-flyer-aesthetics' },
          { _key: 'fp-4', _type: 'reference', _ref: 'project-music-art-covers' },
        ],
      },
      {
        _key: 'sec-what-we-do',
        _type: 'homepageSection',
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
        _type: 'homepageSection',
        sectionType: 'whyCraneBoost',
        enabled: true,
        layoutVariant: 'split',
        eyebrow: 'Why CraneBoost',
        heading: 'We bridge the gap between aesthetics and consistent execution.',
        body: 'By combining professional art direction with active social media management, we ensure your brand maintains a cohesive voice across every post, campaign, and customer touchpoint. As an incorporated studio (CRANEBOOST LIMITED, RC: 8173314), our work is built on accountability, precision, and clear communication.',
        primaryCtaLabel: 'About CraneBoost',
        primaryCtaHref: '/about',
        points: [
          { _key: 'w-1', number: '01', title: 'Founder-Led Art Direction', description: 'Direct senior creative oversight on every identity, campaign graphic, and motion asset.' },
          { _key: 'w-2', number: '02', title: 'Unified Visual & Social Systems', description: 'Your logos, flyers, video edits, captions, and posting cadence work together as one brand language.' },
          { _key: 'w-3', number: '03', title: 'Corporate Accountability', description: 'Fully incorporated in Nigeria (RC: 8173314) with transparent monthly packages and dependable timelines.' },
        ],
      },
      {
        _key: 'sec-our-approach',
        _type: 'homepageSection',
        sectionType: 'ourApproach',
        enabled: true,
        layoutVariant: 'editorial',
        eyebrow: 'Our Approach',
        heading: 'Structured creative process from first brief to monthly publishing.',
        subheading: 'Clear stages keep expectations aligned, revisions purposeful, and brand quality consistent week after week.',
        points: [
          { _key: 'a-1', number: '01', title: 'Discover & Position', description: 'We study your business, audience, platforms, and competitors to establish clear messaging and direction.' },
          { _key: 'a-2', number: '02', title: 'Direct & Design', description: 'We craft the core identity assets, visual systems, flyers, and short-form video edits tailored to your channels.' },
          { _key: 'a-3', number: '03', title: 'Plan & Publish', description: 'We pair visual assets with researched captions, hashtags, and structured content calendars scheduled on time.' },
          { _key: 'a-4', number: '04', title: 'Manage & Refine', description: 'We stay active across weekday engagement, deliver performance reports, and evolve strategy each cycle.' },
        ],
      },
      {
        _key: 'sec-featured-projects',
        _type: 'homepageSection',
        sectionType: 'featuredProjects',
        enabled: true,
        layoutVariant: 'dark',
        eyebrow: 'Studio Spotlight',
        heading: 'Inside the studio & motion craft.',
        subheading: 'Explore our studio brand presentation alongside our motion graphics and video editing reels.',
        featuredProjects: [
          { _key: 'sp-1', _type: 'reference', _ref: 'project-inside-craneboost' },
          { _key: 'sp-2', _type: 'reference', _ref: 'project-video-animations' },
        ],
        primaryCtaLabel: 'Open Full Behance Portfolio',
        primaryCtaHref: 'https://www.behance.net/cranebostudios',
      },
      {
        _key: 'sec-pricing',
        _type: 'homepageSection',
        sectionType: 'pricing',
        enabled: true,
        layoutVariant: 'editorial',
        eyebrow: 'Transparent Pricing',
        heading: 'Social Media Management Packages',
        subheading: 'Choose the right package to build your online presence, engage your audience, and grow your business.',
      },
      {
        _key: 'sec-testimonials',
        _type: 'homepageSection',
        sectionType: 'testimonials',
        enabled: true,
        layoutVariant: 'minimal',
        eyebrow: 'Client Feedback',
        heading: 'Verified client perspectives.',
      },
      {
        _key: 'sec-enquiry-cta',
        _type: 'homepageSection',
        sectionType: 'enquiryCta',
        enabled: true,
        layoutVariant: 'dark',
        eyebrow: 'Start a Project',
        heading: 'Let’s create something meaningful for your brand.',
        subheading: 'Tell us what you are building—whether you need a brand identity, campaign creatives, or monthly social media management.',
        primaryCtaLabel: 'Start a Project',
        primaryCtaHref: '/contact',
        secondaryCtaLabel: 'Message on Telegram',
        secondaryCtaHref: 'https://t.me/+2348161545269',
      },
    ],
  });
  console.log('✓ Homepage Sections Builder seeded');

  // About Page Singleton
  const founderImg = await uploadRemoteImage(
    'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/c81f92250213987.6a22ece94a905.jpg',
    'favour-ajayi-inside-craneboost.webp',
  );
  await client.createOrReplace({
    _id: 'aboutPage',
    _type: 'aboutPage',
    eyebrow: 'About CraneBoost',
    headline: 'Visual craftsmanship meets strategic social media leadership.',
    introduction:
      'CraneBoost is a founder-led social media management and creative design studio based in Lagos, Nigeria. Founded to unite strategic brand positioning with disciplined visual execution, we act as a dependable creative partner for startups, entrepreneurs, and growing businesses.',
    founderName: 'Favour Ajayi',
    founderRole: 'Founder, Senior Creative Designer & Social Media Manager',
    founderBio:
      'I am a multidisciplinary designer and social media manager dedicated to crafting visual systems at the crossroads of culture, emotion, and aesthetics. Beyond design, I manage digital presence for brands and companies, using storytelling to navigate identities and find the right balance between enduring values and constant change.',
    ...(founderImg ? { founderPortrait: { ...founderImg, alt: 'Favour Ajayi — Founder of CraneBoost' } } : {}),
    founderPortraitExternalUrl:
      'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/c81f92250213987.6a22ece94a905.jpg',
    incorporationNote:
      'CraneBoost is a fully incorporated entity in Nigeria — CRANEBOOST LIMITED (RC: 8173314) — built on creative excellence and corporate accountability.',
    philosophyHeading: 'Creative Philosophy',
    philosophyBody:
      'We craft identities that move—striking a deliberate balance between the polished and the raw, while always remaining functional. Every visual choice is grounded in clarity, strong typography, and cohesive storytelling so brands earn trust at first glance.',
    approachHeading: 'How We Work With Clients',
    approachPoints: [
      { _key: 'ap-1', title: 'Ecosystem Thinking', description: 'Brands do not just need an isolated flyer or logo—they need a partner that keeps identity, content, captions, and channel management aligned.' },
      { _key: 'ap-2', title: 'Clarity Over Noise', description: 'We strip away visual clutter so your offer, story, and brand signature stand out naturally across mobile feeds and digital touchpoints.' },
      { _key: 'ap-3', title: 'Dependable Delivery', description: 'Structured planning, defined deliverables, transparent Naira pricing packages, and responsive communication via email and Telegram.' },
    ],
    edgeHeading: 'The CraneBoost Edge',
    edgeBody:
      'We bridge the gap between aesthetics and results. By combining professional art direction with active social media management, we ensure your brand maintains a cohesive voice across every touchpoint. Our approach is built on accountability, precision, and a deep understanding of what makes a brand thrive in the digital age.',
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Adobe After Effects', 'Adobe Premiere Pro', 'CapCut', 'Canva'],
    experienceTimeline: [
      { _key: 'exp-1', period: '2026 — Present', role: 'Video Strategist & Editor', organization: 'Genix Technologies' },
      { _key: 'exp-2', period: '2026 — Present', role: 'Senior Graphics Designer', organization: 'Selum Stores' },
      { _key: 'exp-3', period: '2024 — 2025', role: 'Senior Graphics Designer & Illustrator', organization: 'Microsparkles' },
      { _key: 'exp-4', period: '2022 — 2023', role: 'Graphics Designer & Illustrator', organization: 'Bells Gadgets' },
      { _key: 'exp-5', period: '2020 — 2021', role: 'Graphics Designer & Illustrator', organization: 'Free Daily Odds' },
      { _key: 'exp-6', period: '2018 — 2019', role: 'Graphics Designer & Illustrator', organization: 'Omaycrun Beauty' },
    ],
    ctaHeading: 'Ready to build a stronger digital presence?',
    ctaText:
      'Share your goals with CraneBoost and we will put together a clear creative or social media management plan for your brand.',
    ctaButtonLabel: 'Work With Us',
  });
  console.log('✓ About Page seeded');
  console.log('\nDone! All verified CraneBoost content is now live in Sanity CMS.');
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
