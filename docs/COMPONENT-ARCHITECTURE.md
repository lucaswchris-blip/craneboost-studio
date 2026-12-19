# CraneBoost Component & Design Token Architecture

This document explains how `craneboost.studio` separates **brand design tokens**, **reusable UI components**, and **CMS content** so CraneBoost can evolve its design over time without rebuilding from scratch.

---

## 1. Separation of Concerns

| Layer | Location | Responsibility |
| :--- | :--- | :--- |
| **Design Tokens** | `apps/web/src/styles/tokens.css` & `global.css` | Centralised colours, typography scale, spacing, radii, shadows, and motion curves. |
| **UI Primitives** | `apps/web/src/components/ui/` | Reusable `Button`, `Container`, `Eyebrow`, and `SectionHeading` primitives. |
| **Global Shell** | `apps/web/src/components/layout/` & `src/layouts/BaseLayout.astro` | Sticky navigation header, mobile drawer, Midnight Navy footer, SEO/Open Graph tags, and JSON-LD. |
| **Modular Sections** | `apps/web/src/components/sections/` | Approved homepage and landing sections rendered dynamically in the order set in Sanity CMS (`SectionRenderer.astro`). |
| **Portfolio System** | `apps/web/src/components/portfolio/` | Editorial `ProjectShowcaseCard` and filterable `PortfolioGrid`. |
| **Forms & API** | `apps/web/src/components/forms/ContactForm.astro` & `src/pages/api/contact.ts` | Accessible project enquiry form with `?package=` & `?service=` pre-selection, honeypot, Turnstile verification, and Resend email delivery. |
| **CMS Content Layer** | `apps/web/src/lib/` & `apps/studio/` | Sanity GROQ queries, Sanity Image CDN URL builder, strict TypeScript interfaces, and Sanity Studio schemas. |

---

## 2. Approved Design Tokens (`tokens.css`)

All visual surfaces reference CSS custom properties rather than hardcoded hex values inside pages:

- **Primary Brand Accent:** `--color-brand-primary` (`#004AAD`, CraneBoost Cobalt) & `--color-brand-hover` (`#003A8C`)
- **Deep Secondary Surfaces:** `--color-brand-navy` (`#03245A`) & `--color-brand-abyss` (`#001C43`)
- **Signature Light Tints:** `--color-surface-sky` (`#E6F4FF`), `--color-surface-sky-deep` (`#D8EEFC`), `--color-pattern-wave` (`#CFE0FA`)
- **Editorial Neutrals:** `--color-canvas` (`#FFFFFF`), `--color-surface-paper` (`#F7F9FC`), `--color-border` (`#DFE6F0`), `--color-ink` (`#0A0B0E`), `--color-ink-muted` (`#3E4856`)
- **Typography:** `--font-display` (`Plus Jakarta Sans`) and `--font-body` (`Inter`)

In Sanity Studio (`Global Website Settings`), the owner can switch the brand accent strictly between approved accessible tokens (`cobalt`, `deep-cobalt`, `navy`). Arbitrary CSS is intentionally disallowed in the CMS to protect visual consistency and WCAG contrast.

---

## 3. Reusable Homepage Section System

`src/components/sections/SectionRenderer.astro` renders `homepage.sections[]` in the exact order defined in Sanity Studio and skips any section where `enabled === false`. Supported `sectionType` blocks:

1. `hero` — `HeroSection.astro`
2. `selectedWork` — `SelectedWorkSection.astro`
3. `whatWeDo` — `WhatWeDoSection.astro`
4. `whyCraneBoost` — `WhyCraneBoostSection.astro`
5. `ourApproach` — `OurApproachSection.astro`
6. `featuredProjects` — `FeaturedProjectsSection.astro`
7. `pricing` — `PricingSection.astro`
8. `testimonials` — `TestimonialsSection.astro` *(auto-hidden until verified quotes are published)*
9. `enquiryCta` — `EnquiryCtaSection.astro`

To add a new section type during a future redesign:
1. Create a new Astro component in `apps/web/src/components/sections/`.
2. Register the new `sectionType` option in `apps/studio/schemas/homepage.ts`.
3. Add a matching `case` inside `apps/web/src/components/sections/SectionRenderer.astro`.

---

## 4. Visual Craft Standard

All UI updates must follow `.agents/skills/apple-inspired-studio-design/SKILL.md`, ensuring:
- Desktop-first composition adapted deliberately for tablet (`768px`) and mobile (`390px`)
- Full keyboard focus visibility and `prefers-reduced-motion` support
- Real artwork given generous negative space without repetitive generic SaaS templates
