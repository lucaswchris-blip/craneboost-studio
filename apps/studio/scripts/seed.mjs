/**
 * CraneBoost Studio Sanity CMS Seed Script
 * Populates Global Settings, Official Logos, Homepage Sections, About Page,
 * all 6 verified Behance Portfolio Projects (5 categories + structured case study fields),
 * all 8 Services grouped into 3 main categories, and the Monthly Social Media Packages
 * (Starter ₦100,000 / Growth ₦175,000 / Growth Plus ₦250,000) + One-Time Creative Projects.
 * Leaves Verified Testimonials completely empty (no fabricated testimonials).
 *
 * Usage:
 *   SANITY_STUDIO_PROJECT_ID=x0ql6e1n SANITY_WRITE_TOKEN=sk... npm run seed:cms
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
  console.log(`Seeding CraneBoost Studio Sanity dataset (${projectId}/${dataset})...`);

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
    brandName: 'CraneBoost Studio',
    legalEntity: 'CRANEBOOST LIMITED',
    cacNumber: 'RC: 8173314',
    location: 'Lagos, Nigeria',
    ...(logoCobalt ? { logoCobalt } : {}),
    ...(logoWhite ? { logoWhite } : {}),
    ...(favicon ? { favicon } : {}),
    ...(ogImage ? { seoOgImage: ogImage } : {}),
    accentToken: 'cobalt',
    contactEmail: 'craneboost@gmail.com',
    telegramNumber: '+234 816 154 5269',
    telegramUrl: 'https://t.me/+2348161545269',
    tiktokHandle: '@craneboostltd',
    tiktokUrl: 'https://www.tiktok.com/@craneboostltd',
    behanceUrl: 'https://www.behance.net/cranebostudios',
    studioUrl: 'https://craneboost-studio.sanity.studio',
    navigation: [
      { _key: 'nav-home', label: 'Home', href: '/' },
      { _key: 'nav-work', label: 'Work', href: '/work' },
      { _key: 'nav-services', label: 'Services', href: '/services' },
      { _key: 'nav-about', label: 'About', href: '/about' },
      { _key: 'nav-contact', label: 'Contact', href: '/contact' },
    ],
    footerTagline:
      'A Lagos-based creative agency specializing in motion graphics, graphic design, brand identity, and monthly social media management for Nigerian and international businesses.',
    footerLegalNote: 'CRANEBOOST LIMITED (RC: 8173314) · Lagos, Nigeria',
    seoDefaultTitle: 'CraneBoost Studio — Design, Motion & Social Media Management in Lagos, Nigeria',
    seoDefaultDescription:
      'CraneBoost Studio is a creative agency in Lagos, Nigeria helping growing businesses strengthen their online presence through strategic visual design, motion graphics, and consistent social media management.',
  });
  console.log('✓ Global Website Settings seeded');

  const projectsSeed = [
    {
      _id: 'project-brand-identity-designs',
      title: 'Brand Identity Designs',
      slug: 'brand-identity-designs',
      categories: ['Brand Identity', 'Social Media Designs', 'Campaign Design'],
      summary:
        'A cohesive campaign of promotional and social media visuals designed to help Craneboost Logs stand out cleanly across its digital space.',
      introduction:
        'This showcase focuses on a set of promotional flyers and social media graphics designed to help Craneboost Logs stand out across its digital channels. Built around CraneBoost’s Cobalt Blue (#004AAD), Sky Mist backdrops, organic wave motifs, and bold geometric typography, the campaign maintains clear visual consistency across announcements, reliability messaging, and regular engagement.',
      clientIndustry: 'Digital Services & Brand Solutions',
      projectObjective:
        'Create a unified library of promotional social media designs and campaign flyers that communicate reliability clearly and keep brand recognition consistent across feeds.',
      creativeDirection:
        'High-contrast Cobalt Blue (#004AAD), Midnight Navy (#03245A), and crisp Sky Mist (#E6F4FF) surfaces anchored by bold geometric headlines and clean contact architecture.',
      designProcess:
        'Defined the core colour hierarchy and typographic grid first, then produced modular campaign layouts covering announcements, value statements, weekday engagement, and weekend promos.',
      deliverables: [
        'Cohesive social media campaign flyer suite',
        'Branded promotional templates & typography system',
        'Consistent footer & channel contact layout',
      ],
      relatedServiceTitle: 'Social Media Design',
      relatedServiceHref: '/services#social-media-design',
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
      categories: ['Brand Identity', 'Campaign Design'],
      summary:
        'Studio brand presentation outlining CraneBoost’s philosophy, capabilities, tool stack, corporate incorporation, and visual direction.',
      introduction:
        'Inside Craneboost is the studio’s own corporate presentation deck—outlining CraneBoost Studio’s brand positioning, multidisciplinary capabilities, corporate incorporation (CRANEBOOST LIMITED, RC: 8173314), production tool stack, and creative edge.',
      clientIndustry: 'Creative Agency & Brand Communications',
      projectObjective:
        'Present CraneBoost’s capabilities, incorporation credentials, and creative positioning in a clear, structured editorial deck for prospective business clients.',
      creativeDirection:
        'Minimal pure-white widescreen canvas paired with tight-tracked neo-grotesque typography, disciplined spacing, and subtle Cobalt Blue accents.',
      designProcess:
        'Structured the brand narrative across 2:1 widescreen presentation slides covering studio overview, leadership, capabilities, corporate registration, tools, and visual edge.',
      deliverables: [
        'Widescreen corporate brand presentation deck',
        'Editorial typography & grid specification',
        'Agency positioning & visual language framework',
      ],
      relatedServiceTitle: 'Social Media Management',
      relatedServiceHref: '/services#social-media-management',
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
        'A curated collection of bespoke brand marks, wordmarks, and identity info-cards crafted across tech, retail, beauty, and lifestyle brands.',
      introduction:
        'This portfolio showcase presents logos and brand info-cards designed for emerging and established businesses—ranging from minimalist geometric emblems to expressive wordmarks and refined luxury medallions.',
      clientIndustry: 'Tech, Retail, Beauty & Consumer Brands',
      projectObjective:
        'Develop distinctive, recognizable logo marks and clean brand info-cards that scale cleanly from mobile profile avatars to printed collateral.',
      creativeDirection:
        'Sector-appropriate visual restraint—matching monochrome precision to gadget/tech brands, refined gold medallions to beauty labels, and expressive script work to creative studios.',
      designProcess:
        'Translated each business’s positioning into balanced vector marks in Adobe Illustrator and tested legibility across light, dark, and square social profile formats.',
      deliverables: [
        'Primary & secondary logo lockups',
        'Brand presentation info-cards',
        'Social avatar & collateral-ready vector marks',
      ],
      relatedServiceTitle: 'Social Media Design',
      relatedServiceHref: '/services#social-media-design',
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
      categories: ['Flyers and Advertising', 'Social Media Designs'],
      summary:
        'Commercial flyers, product labels, event announcements, and social promotional graphics crafted for high mobile clarity.',
      introduction:
        'A curated selection of promotional flyers, product packaging labels, fragrance campaigns, and event announcements created to help businesses communicate offers clearly and stop the scroll.',
      clientIndustry: 'Retail, Consumer Products, Events & E-Commerce',
      projectObjective:
        'Produce clear, conversion-ready promotional flyers and product visuals that communicate pricing, offers, and event information at a glance on mobile screens.',
      creativeDirection:
        'Product-led composition with strong focal lighting, clean typographic hierarchy, and structured call-to-action placement.',
      designProcess:
        'Reviewed offer details and product photography, established visual hierarchy prioritizing headline and offer clarity, and delivered print- and social-ready formats.',
      deliverables: [
        'Promotional retail & campaign flyers',
        'Product packaging label designs',
        'Square & portrait social media graphics',
      ],
      relatedServiceTitle: 'Social Media Design',
      relatedServiceHref: '/services#social-media-design',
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
      categories: ['Campaign Design', 'Flyers and Advertising'],
      summary:
        'Atmospheric album and single cover art created for independent recording artists and music labels.',
      introduction:
        'This collection showcases music release cover artwork created for independent artists and labels—combining portrait compositing, custom illustration, atmospheric lighting, and bold title lettering.',
      clientIndustry: 'Music, Entertainment & Independent Labels',
      projectObjective:
        'Create distinctive release artwork that communicates the mood of each track and stays legible across digital streaming thumbnails and promotional social feeds.',
      creativeDirection:
        'Atmospheric colour grading, strong central silhouette framing, and custom release typography engineered for square 1:1 streaming formats.',
      designProcess:
        'Translated artist direction and track mood into photographic composites and custom illustrated sleeves, refining contrast for both full-bleed promotion and small platform thumbnails.',
      deliverables: [
        'High-resolution 1:1 streaming cover art',
        'Custom release typography & title treatment',
        'Social announcement artwork',
      ],
      relatedServiceTitle: 'Social Media Design',
      relatedServiceHref: '/services#social-media-design',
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
      categories: ['Motion Graphics', 'Campaign Design'],
      summary:
        'Promotional motion graphics, animated brand visuals, and short-form commercial video edits built for social feeds and digital campaigns.',
      introduction:
        'This portfolio collection presents motion graphics, animated brand advertisements, and short-form video edits produced for businesses using Adobe After Effects, Adobe Illustrator, and CapCut.',
      clientIndustry: 'Consumer Brands, SMEs & Digital Campaigns',
      projectObjective:
        'Capture viewer attention rapidly on social platforms and communicate brand offers more effectively than static posts alone.',
      creativeDirection:
        'Fast, purposeful kinetic pacing with clean brand framing, legible animated typography, and high-contrast visual transitions built for mobile screens.',
      designProcess:
        'Prepared vector brand elements in Adobe Illustrator, animated scenes and kinetic typography in Adobe After Effects, and refined pacing and sound alignment in CapCut for social distribution.',
      deliverables: [
        'Promotional motion graphics & animated brand promos',
        'Short-form social video edits',
        'Campaign animation sequences for digital distribution',
      ],
      relatedServiceTitle: 'Motion and Advertising',
      relatedServiceHref: '/services#motion-and-advertising',
      publishedDate: 'May 28, 2026',
      tools: ['Adobe After Effects', 'Adobe Illustrator', 'CapCut'],
      creativeFields: ['Motion Graphics', 'Animation'],
      behanceUrl: 'https://www.behance.net/gallery/250164129/Video-Animations',
      featured: true,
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
      clientIndustry: p.clientIndustry,
      projectObjective: p.projectObjective,
      creativeDirection: p.creativeDirection,
      designProcess: p.designProcess,
      deliverables: p.deliverables,
      relatedServiceTitle: p.relatedServiceTitle,
      relatedServiceHref: p.relatedServiceHref,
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

  // Services grouped under the 3 core categories
  const servicesSeed = [
    ['service-motion-graphics', 'Motion Graphics', 'Motion and Advertising', 'Promotional motion graphics, product animations, logo animations, and short-form video adverts.', 'Using Adobe After Effects, Illustrator, Premiere Pro, and CapCut, we turn brand concepts, offers, and product highlights into clear animated adverts and motion pieces built to hold attention.', ['Promotional motion graphics & animated adverts', 'Product animations & logo animations', 'Short-form social video content & campaign animations'], 'Request Motion Quote', 1],
    ['service-advertising-creatives', 'Advertising Creatives', 'Motion and Advertising', 'Conversion-focused static and motion ad creatives designed for promotional campaigns and paid social.', 'We design high-clarity promotional campaign creatives built around clear visual hierarchy so audiences grasp your offer immediately across Instagram, Facebook, TikTok, and digital placements.', ['Campaign ad visuals & animated promos', 'Offer-focused headline & product layout hierarchy', 'Format adaptations for feed, stories & reels'], 'Request Campaign Quote', 2],
    ['service-graphic-design', 'Graphic Design', 'Social Media Design', 'Promotional flyers, product graphics, campaign visuals, packaging labels, and info-cards.', 'We craft clean, commercial graphic design built for mobile legibility and brand authority—from promotional flyers and announcement posters to product labels and social campaign kits.', ['Promotional flyers & commercial posters', 'Product graphics & packaging labels', 'Campaign layouts & digital brand collateral'], 'Request Design Quote', 3],
    ['service-content-creation', 'Content Creation', 'Social Media Design', 'Social media graphics, Instagram carousels, visual content bundles, and brand-consistent templates.', 'We create structured sets of branded social posts, multi-slide Instagram carousels, and promotional visuals that keep your feed professional and visually unified.', ['Social media graphics & Instagram carousels', 'Branded feed templates & visual systems', 'Campaign content bundles ready for publishing'], 'Request Content Design', 4],
    ['service-brand-identity-design', 'Brand Identity Design', 'Social Media Design', 'Distinctive logos, colour palettes, typography systems, and brand info-cards that build recognition.', 'We build cohesive visual identities from the ground up—combining custom logo design, disciplined colour tokens, typography direction, and practical brand collateral.', ['Primary & secondary logo mark suite', 'Brand colour & typography direction', 'Info-cards & social profile visual kit'], 'Request Brand Identity Quote', 5],
    ['service-social-media-management', 'Social Media Management', 'Social Media Management', 'Structured monthly content calendars, post design, captions, scheduling, and performance reporting.', 'We handle your ongoing monthly social media presence—combining content planning, visual post design, caption writing, publishing/scheduling where supported, and performance reporting.', ['Monthly content calendars & content planning', 'Branded post design, stories & caption writing', 'Scheduling (where supported) & performance reporting'], 'Request Monthly Management', 6],
    ['service-social-media-strategy', 'Social Media Strategy', 'Social Media Management', 'Clear content pillars, audience positioning, competitor reviews, and platform roadmaps for business growth.', 'Before creating content, we establish clear messaging pillars, target audience positioning, and a structured publishing direction aligned with your business goals.', ['Brand positioning & content pillar definition', 'Competitor & market communication audit', 'Monthly strategic roadmap & consultations'], 'Request Strategy Session', 7],
    ['service-social-media-account-management', 'Social Media Account Management', 'Social Media Management', 'Profile optimisation, visual brand alignment, weekday responsiveness, and dependable account consistency.', 'We keep your social profiles structured, visually aligned, and consistently maintained so every prospective client who visits your page sees a credible, active business.', ['Profile bio & visual highlight alignment', 'Weekday comment & message management (Growth & Growth Plus)', 'Consistent brand voice & scheduled oversight'], 'Enquire About Account Care', 8],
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
  console.log('✓ 8 Services seeded across 3 core categories');

  // Remove legacy package-premium if it exists so only Starter / Growth / Growth Plus remain
  try {
    await client.delete('package-premium');
  } catch {
    // ignore if absent
  }

  // Monthly Pricing Packages (₦100,000 / ₦175,000 / ₦250,000)
  const packagesSeed = [
    {
      _id: 'package-starter',
      name: 'Starter',
      slug: 'starter',
      priceDisplay: '₦100,000',
      billingPeriod: '/month',
      recommended: false,
      description: 'Built for small businesses and startups establishing a consistent, credible social media presence.',
      platformsSummary: '1 platform',
      postsSummary: '8 designed posts/mo',
      storiesSummary: 'Stories via add-on',
      features: [
        '1 social media platform',
        '8 designed posts per month',
        'Caption writing & hashtag research',
        'Monthly content planning & calendar',
        'Post scheduling (where supported)',
        'Basic brand positioning & visual consistency',
        'Monthly content performance report',
      ],
      notIncluded: [
        'Paid advertising budgets (paid directly by client)',
        'On-location photography or filming',
        'Short-form video editing & weekday inbox management',
      ],
      howToRequest: 'Select Starter below to submit your brief—no automatic billing or subscription lock-in.',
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
      description: 'Ideal for growing businesses seeking stronger brand visibility, regular video content, and active engagement.',
      platformsSummary: '2 platforms',
      postsSummary: '12 designed posts/mo',
      storiesSummary: '4 stories/mo + 2 short videos',
      features: [
        '2 social media platforms',
        '12 designed posts per month',
        '2 short video edits per month (client-supplied footage)',
        '4 stories per month',
        'Caption writing & hashtag research',
        'Monthly content planning & scheduling',
        'Weekday comment & message management',
        'Basic competitor research',
        'Monthly strategy consultation & performance report',
      ],
      notIncluded: [
        'Paid advertising spend (paid directly by client)',
        'On-location shoots or physical photography',
        'Paid ads campaign management (available as add-on)',
      ],
      howToRequest: 'Request Growth below to confirm your target platforms and start with a structured onboarding brief.',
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
      description: 'Designed for established brands and high-activity businesses requiring multi-platform creative direction and reporting.',
      platformsSummary: '3 platforms',
      postsSummary: '20 designed posts/mo',
      storiesSummary: '8 stories/mo + 4 short videos',
      features: [
        '3 social media platforms',
        '20 designed posts per month',
        '4 short video edits per month (client-supplied footage)',
        '8 stories per month',
        'Caption writing & hashtag research',
        'Monthly content planning & scheduling',
        'Weekday comment & message management',
        'Advanced brand strategy & competitor research',
        'Facebook and Instagram ad management (ad spend separate)',
        'Twice-monthly strategy consultations & performance reports',
      ],
      notIncluded: [
        'Media / advertising budgets (paid directly to ad platforms)',
        'On-location filming, studio rental, or product photography',
      ],
      howToRequest: 'Request Growth Plus below to schedule a discovery call and align on multi-platform deliverables.',
      ctaLabel: 'Request Growth Plus',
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
    sectionTitle: 'Monthly Social Media Management Packages',
    subtitle:
      'Transparent monthly retainers for Nigerian and international businesses. No automated subscriptions—every engagement starts with clear scope approval.',
    oneTimeTitle: 'One-Time Creative Projects',
    oneTimeSubtitle:
      'Need standalone design, motion graphics, or campaign assets without a monthly retainer? Start with clear project-based pricing.',
    oneTimeDisclaimer:
      'All prices listed above are starting rates, not fixed prices for every project. Final quotations are provided after reviewing project complexity, deliverables, and workload.',
    oneTimeOffers: [
      {
        _key: 'ot-a',
        code: 'A',
        name: 'Flyer Design',
        slug: 'flyer-design',
        startingPrice: 'Starting from ₦10,000',
        serviceValue: 'Flyer Design',
        summary: 'High-clarity promotional flyers, launch posters, and event visuals crafted for immediate mobile and print legibility.',
        deliverables: ['Custom concept tailored to your offer & brand', 'High-resolution digital & social-ready export', 'One structured revision round included'],
        idealFor: 'Product launches, sales promotions, events, and announcements.',
      },
      {
        _key: 'ot-b',
        code: 'B',
        name: 'Social Media Design Bundle',
        slug: 'social-media-design-bundle',
        startingPrice: 'Starting from ₦15,000',
        serviceValue: 'Social Media Design',
        summary: 'Cohesive multi-post graphics or swipeable carousel visuals designed to elevate your feed without a monthly retainer.',
        deliverables: ['Coordinated social graphics or carousel set', 'Consistent typography & brand colour application', 'Platform-optimised aspect ratios (1:1 / 4:5)'],
        idealFor: 'SMEs, personal brands, and campaigns needing a cohesive content batch.',
      },
      {
        _key: 'ot-c',
        code: 'C',
        name: 'Motion Graphics',
        slug: 'motion-graphics',
        startingPrice: 'Starting from ₦15,000',
        serviceValue: 'Motion Graphics',
        summary: 'Attention-grabbing logo animations, short-form animated adverts, and product motion cuts built for modern feeds.',
        deliverables: ['Animated advert, logo reveal, or product motion cut', 'Paced for vertical Reels/TikTok or widescreen display', 'Ready-to-publish MP4 export after review'],
        idealFor: 'Businesses promoting offers, launches, and brand visibility through video.',
      },
      {
        _key: 'ot-d',
        code: 'D',
        name: 'Promotional Campaign Package',
        slug: 'promotional-campaign-package',
        startingPrice: 'Custom quotation',
        serviceValue: 'Other',
        summary: 'Combined visual direction, campaign graphics, flyers, and motion adverts tailored to a specific launch or seasonal push.',
        deliverables: ['Unified campaign visual direction', 'Mix of static flyers, carousels & motion creatives', 'Tailored scope based on complexity & workload'],
        idealFor: 'Brands launching new products, seasonal sales, or multi-channel campaigns.',
      },
    ],
    addOnsTitle: 'Optional Add-Ons',
    addOns: [
      { _key: 'ao-1', title: 'Additional social media platform', price: '₦20,000/month' },
      { _key: 'ao-2', title: 'Extra graphic design post', price: '₦3,000/post' },
      { _key: 'ao-3', title: 'Extra short video editing', price: '₦7,500/video' },
      { _key: 'ao-4', title: 'Social media account setup & bio optimisation', price: '₦15,000 one-time' },
      { _key: 'ao-5', title: 'Ad management for Starter & Growth', price: '₦20,000/month' },
      { _key: 'ao-6', title: 'Brand identity design', price: 'From ₦35,000' },
    ],
    importantInfoTitle: 'Important Package Terms',
    importantNotes: [
      'Advertising budgets are paid separately by clients directly to ad platforms.',
      'Photography and on-location filming are quoted separately.',
      'Each content item includes one structured revision round.',
      'Monthly post counts refer to total content pieces, which may be adapted across platforms.',
      'Short video editing uses client-supplied footage unless motion graphics are specified.',
      'No automatic recurring billing—monthly management is invoiced clearly per agreed billing cycle.',
    ],
    ctaHeading: 'Need a custom monthly scope or one-time quotation?',
    ctaText: 'Share your business goals and deliverables—we will respond with a straightforward scope and quote.',
    ctaButtonLabel: 'Request a Project Quote',
  });
  console.log('✓ Monthly packages (₦100k/₦175k/₦250k) & One-Time offers seeded');

  // Homepage Singleton
  await client.createOrReplace({
    _id: 'homepage',
    _type: 'homepage',
    seoTitle: 'CraneBoost Studio — Design, Motion & Social Media Management in Lagos, Nigeria',
    seoDescription:
      'We help Nigerian and international businesses build a stronger online presence through strategic visual design, motion graphics, and consistent social media management.',
    sections: [
      {
        _key: 'sec-hero',
        _type: 'homepageSection',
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
      },
      {
        _key: 'sec-what-we-do',
        _type: 'homepageSection',
        sectionType: 'whatWeDo',
        enabled: true,
        layoutVariant: 'minimal',
        eyebrow: 'Services Overview',
        heading: 'Three focused disciplines built to help your business stand out and convert.',
        subheading:
          'Whether you need attention-grabbing motion adverts, cohesive social media graphics, or full monthly account management, every service is structured for business clarity.',
        primaryCtaLabel: 'Explore Services & Deliverables',
        primaryCtaHref: '/services',
      },
      {
        _key: 'sec-selected-work',
        _type: 'homepageSection',
        sectionType: 'selectedWork',
        enabled: true,
        layoutVariant: 'editorial',
        eyebrow: 'Selected Portfolio Projects',
        heading: 'Creative work built for commercial clarity and brand recognition.',
        subheading:
          'Inspect real CraneBoost Studio projects across brand identity, social media design, promotional flyers, cover artwork, and motion graphics.',
        primaryCtaLabel: 'Explore All Portfolio Work',
        primaryCtaHref: '/work',
        featuredProjects: [
          { _key: 'fp-1', _type: 'reference', _ref: 'project-brand-identity-designs' },
          { _key: 'fp-2', _type: 'reference', _ref: 'project-video-animations' },
          { _key: 'fp-3', _type: 'reference', _ref: 'project-flyer-aesthetics' },
          { _key: 'fp-4', _type: 'reference', _ref: 'project-logos-and-info-card' },
        ],
      },
      {
        _key: 'sec-why-craneboost',
        _type: 'homepageSection',
        sectionType: 'whyCraneBoost',
        enabled: true,
        layoutVariant: 'split',
        eyebrow: 'Why Choose CraneBoost Studio',
        heading: 'Built for businesses that want serious creative quality—not guesswork.',
        body: 'Many growing brands struggle with inconsistent freelancers, cluttered flyers, and inactive social pages. CraneBoost Studio combines commercial art direction, motion production, and structured social media management inside one registered Lagos agency (CRANEBOOST LIMITED, RC: 8173314).',
        primaryCtaLabel: 'About CraneBoost Studio',
        primaryCtaHref: '/about',
        points: [
          { _key: 'w-1', number: '01', title: 'Commercial Design Standards', description: 'Clean visual hierarchy and disciplined typography built to build trust with paying customers—not template clutter.' },
          { _key: 'w-2', number: '02', title: 'Design, Motion & Social Under One Roof', description: 'Your flyers, animated adverts, captions, and monthly calendar share one cohesive brand identity instead of disjointed styles.' },
          { _key: 'w-3', number: '03', title: 'Transparent Pricing & Corporate Accountability', description: 'Registered in Nigeria (RC: 8173314) with upfront Naira starting rates, clear deposit terms, and structured revision rounds.' },
        ],
      },
      {
        _key: 'sec-our-approach',
        _type: 'homepageSection',
        sectionType: 'ourApproach',
        enabled: true,
        layoutVariant: 'editorial',
        eyebrow: 'Our Creative Process',
        heading: 'A clear four-step workflow from enquiry to final delivery.',
        subheading: 'Every project follows a structured process so scope, creative direction, deposits, and revisions stay clear from day one.',
        points: [
          { _key: 'p-1', number: 'STEP 01', title: 'Discovery', description: 'You explain your business, target audience, project goals, and what you want to achieve.' },
          { _key: 'p-2', number: 'STEP 02', title: 'Strategy', description: 'CraneBoost Studio defines the creative direction, visual approach, deliverables, and project requirements.' },
          { _key: 'p-3', number: 'STEP 03', title: 'Production', description: 'Design, animation, and content production begin promptly once direction is approved and the required deposit is confirmed.' },
          { _key: 'p-4', number: 'STEP 04', title: 'Delivery', description: 'Completed work goes through the agreed review and revision process before final high-resolution delivery.' },
        ],
      },
      {
        _key: 'sec-pricing',
        _type: 'homepageSection',
        sectionType: 'pricing',
        enabled: true,
        layoutVariant: 'editorial',
        eyebrow: 'Monthly Management Packages',
        heading: 'Monthly Social Media Management Packages',
        subheading: 'Consistent design, planning, caption writing, and reporting tailored for startups, SMEs, and established brands.',
      },
      {
        _key: 'sec-one-time',
        _type: 'homepageSection',
        sectionType: 'oneTimeProjects',
        enabled: true,
        layoutVariant: 'minimal',
        eyebrow: 'Project-Based Pricing',
        heading: 'One-Time Creative Projects',
        subheading: 'Starting offers for businesses that need standalone flyers, social design bundles, motion graphics, or launch campaigns.',
      },
      {
        _key: 'sec-trust-clarity',
        _type: 'homepageSection',
        sectionType: 'trustClarity',
        enabled: true,
        layoutVariant: 'editorial',
        eyebrow: 'Working With Us',
        heading: 'Clear expectations before production begins.',
        subheading: 'Everything you should know about deliverables, revisions, deposits, client inputs, and monthly vs. one-time engagements.',
      },
      {
        _key: 'sec-testimonials',
        _type: 'homepageSection',
        sectionType: 'testimonials',
        enabled: true,
        layoutVariant: 'minimal',
        eyebrow: 'Client Feedback',
        heading: 'Verified client testimonials.',
      },
      {
        _key: 'sec-enquiry-cta',
        _type: 'homepageSection',
        sectionType: 'enquiryCta',
        enabled: true,
        layoutVariant: 'dark',
        eyebrow: 'Start a Project',
        heading: 'Ready to strengthen how your business looks online?',
        subheading: 'Share your project requirements or select a monthly social media package. We will reply with clear deliverables, pricing, and next steps.',
        primaryCtaLabel: 'Request a Project Quote',
        primaryCtaHref: '/contact',
        secondaryCtaLabel: 'Explore Our Work',
        secondaryCtaHref: '/work',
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
    eyebrow: 'About CraneBoost Studio',
    headline: 'A Lagos creative agency uniting design craft, motion, and social media execution.',
    introduction:
      'CraneBoost Studio is a registered creative design and social media management agency (CRANEBOOST LIMITED, RC: 8173314) based in Lagos, Nigeria. We serve Nigerian startups, SMEs, personal brands, established companies, and international clients looking for disciplined visual communication and consistent online presence.',
    founderName: 'Favour Ajayi',
    founderRole: 'Founder, Senior Creative Designer & Social Media Manager',
    founderBio:
      'I am a multidisciplinary designer and social media manager dedicated to crafting visual systems at the crossroads of culture, emotion, and aesthetics. Beyond design, I manage digital presence for brands and companies, using storytelling to navigate identities and find the right balance between enduring values and constant change.',
    ...(founderImg ? { founderPortrait: { ...founderImg, alt: 'Favour Ajayi — Founder of CraneBoost Studio' } } : {}),
    founderPortraitExternalUrl:
      'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/c81f92250213987.6a22ece94a905.jpg',
    incorporationNote:
      'CraneBoost Studio operates under CRANEBOOST LIMITED (RC: 8173314), registered in Nigeria — combining creative craft with structured business accountability.',
    philosophyHeading: 'Creative Philosophy',
    philosophyBody:
      'We craft identities, promotional visuals, and motion graphics that communicate clearly at first glance. Every layout balances visual precision with commercial purpose so businesses earn credibility across digital channels.',
    approachHeading: 'How We Work With Clients',
    approachPoints: [
      { _key: 'ap-1', title: 'Business-First Creative Direction', description: 'Every flyer, motion advert, and monthly calendar starts with what your business is selling and who needs to understand it.' },
      { _key: 'ap-2', title: 'Clarity Over Clutter', description: 'We strip away visual noise so your offer, product, and brand identity read cleanly on mobile feeds and promotional screens.' },
      { _key: 'ap-3', title: 'Structured & Accountable Process', description: 'Clear starting rates, defined revision rounds, agreed deposit terms, and direct studio communication from brief to delivery.' },
    ],
    edgeHeading: 'The CraneBoost Edge',
    edgeBody:
      'We bridge the gap between strong visual design and consistent online execution. By bringing motion graphics, graphic design, brand identity, and monthly social media management under one roof, your business maintains a cohesive brand presence across every customer touchpoint.',
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Adobe After Effects', 'Adobe Premiere Pro', 'CapCut', 'Canva'],
    experienceTimeline: [
      { _key: 'exp-1', period: '2026 — Present', role: 'Video Strategist & Editor', organization: 'Genix Technologies' },
      { _key: 'exp-2', period: '2026 — Present', role: 'Senior Graphics Designer', organization: 'Selum Stores' },
      { _key: 'exp-3', period: '2024 — 2025', role: 'Senior Graphics Designer & Illustrator', organization: 'Microsparkles' },
      { _key: 'exp-4', period: '2022 — 2023', role: 'Graphics Designer & Illustrator', organization: 'Bells Gadgets' },
      { _key: 'exp-5', period: '2020 — 2021', role: 'Graphics Designer & Illustrator', organization: 'Free Daily Odds' },
      { _key: 'exp-6', period: '2018 — 2019', role: 'Graphics Designer & Illustrator', organization: 'Omaycrun Beauty' },
    ],
    ctaHeading: 'Ready to strengthen your brand’s online presence?',
    ctaText:
      'Request a project quote for one-time design or motion work, or choose a monthly social media management package.',
    ctaButtonLabel: 'Request a Project Quote',
  });
  console.log('✓ About Page seeded');
  console.log('\nDone! All upgraded CraneBoost Studio content is now live in Sanity CMS.');
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
