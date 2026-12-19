---
name: apple-inspired-studio-design
description: >-
  Guides visual design, layout, typography, colour tokens, motion, component craftsmanship,
  and responsive adaptation for CraneBoost (craneboost.studio). Use whenever designing,
  building, or redesigning pages, components, sections, or brand assets for CraneBoost
  so the site combines Apple's Human Interface Guidelines discipline (clarity, deference,
  depth, hierarchy, consistency) with CraneBoost's unmistakable Cobalt-and-Editorial studio identity.
---

# Apple-Inspired Studio Design Skill — CraneBoost

This skill encodes the visual standard for **CraneBoost (`craneboost.studio`)**. It adapts Apple's design philosophy and engineering attention to detail—not Apple's website or interface—into an original, high-craft creative agency system built around CraneBoost's actual Behance brand identity.

## Authoritative Design References

Consult these official Apple Human Interface Guidelines whenever making visual, structural, or typographic decisions:

- [Apple HIG — Design Principles](https://developer.apple.com/design/human-interface-guidelines/design-principles/) (*Clarity, Deference, Depth, Hierarchy, Consistency*)
- [Apple HIG — Typography](https://developer.apple.com/design/human-interface-guidelines/typography) (*Legibility at every scale, semantic text styles, layout resilience, weight and scale hierarchy*)

---

## Core Design Principles

### 1. Simplicity & Deference
- Remove every interface element that does not directly serve comprehension, navigation, or conversion.
- Give each page section a single, unmistakable purpose.
- Let real portfolio artwork command attention; UI chrome (headers, metadata, controls) must recede in deference to the creative work.
- Use deliberate whitespace—not borders or boxes—as the primary mechanism for establishing visual hierarchy.
- Keep primary navigation restrained (`Home | Work | Services | About | Contact`) with clear active and focus states.
- Do **not** force every section into repeated card grids. Mix full-bleed artwork showcases, editorial split compositions, typographic statements, and structured lists.

### 2. Typography
- Ground CraneBoost's voice in its verified Behance editorial aesthetic (*Inside Craneboost* & *Brand Portfolio*): crisp, tight-tracked neo-grotesque display sans-serif headlines paired with highly legible body copy.
- Use one cohesive sans-serif family across the interface (e.g., `Plus Jakarta Sans` or `Inter` paired with clean system sans-serif fallbacks—never mix competing display families unless CraneBoost provides an official licensed brand typeface).
- Build a strict semantic type scale (`Display`, `Headline 1`, `Headline 2`, `Headline 3`, `Lead`, `Body`, `Caption / Eyebrow`) with fluid responsive sizing (`clamp()`).
- Apply controlled negative letter-spacing (`-0.035em` to `-0.045em`) and tight leading (`1.02`–`1.10`) on large display headlines to echo CraneBoost's Behance presentation style, while keeping body copy open (`1.55`–`1.65` line height) and comfortable to read (`56ch`–`68ch` max measure).
- Restrict weights to Regular (`400`), Medium (`500`), Semibold (`600`), and Bold (`700`). Never rely on ultra-thin display text that fails contrast or legibility.
- Ensure layouts remain resilient when users increase browser text size (no clipped headings, no overlapping inline buttons).

### 3. Layout & Grid Discipline
- Establish a consistent 12-column editorial desktop grid (`max-w-[1360px]` outer container with generous responsive horizontal gutters: `20px` mobile, `32px` tablet, `48px`–`64px` desktop).
- Maintain a clear vertical rhythm across sections (`72px`–`128px` section padding on desktop, `48px`–`72px` on mobile).
- Use intentional asymmetry (e.g., `7/5` or `8/4` editorial splits, staggered portfolio pairings, full-bleed showcase bands) where it improves rhythm and lets vertical, square, and widescreen artwork breathe at their true proportions.
- Preserve natural aspect ratios of CraneBoost's artwork (`2:1` slides, `1:1` covers and brand grids, `4:5` flyers) rather than cropping faces or typography awkwardly.

### 4. Brand Colour System (Extracted from Behance)
Prioritise CraneBoost's verified Behance palette exclusively. Do **not** introduce unrelated hues, purple/blue AI gradients, or decorative multi-stop neon effects.

| Token | Role | HEX | RGB | HSL | Contrast / Usage Rule |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--color-brand-primary` | CraneBoost Cobalt (Primary Accent) | `#004AAD` | `rgb(0, 74, 173)` | `hsl(214, 100%, 34%)` | `8.13:1` on White (AAA). Primary CTAs, active highlights, links, brand accents. |
| `--color-brand-hover` | Deep Cobalt Hover | `#003A8C` | `rgb(0, 58, 140)` | `hsl(215, 100%, 27%)` | `10.59:1` on White (AAA). Hover/pressed state for primary buttons and links. |
| `--color-brand-navy` | Midnight Navy (Deep Secondary) | `#03245A` | `rgb(3, 36, 90)` | `hsl(217, 94%, 18%)` | `14.96:1` on White (AAA). Deep contrast sections, dark editorial surfaces, footer band. |
| `--color-brand-abyss` | Abyss Navy (Darkest Surface) | `#001C43` | `rgb(0, 28, 67)` | `hsl(215, 100%, 13%)` | `16.84:1` on White (AAA). Dark canvas backgrounds and high-depth showcase bands. |
| `--color-brand-azure` | Electric Azure (Controlled Highlight) | `#1A96DC` | `rgb(26, 150, 220)` | `hsl(202, 79%, 48%)` | Use **only** on dark Navy surfaces or large graphic accents—never for small body text on white (`3.26:1`). |
| `--color-surface-sky` | Sky Mist (Signature Brand Tint) | `#E6F4FF` | `rgb(230, 244, 255)` | `hsl(206, 100%, 95%)` | Subtle CraneBoost brand tint band; pair with Cobalt (`7.26:1`) or Ink (`17.57:1`). |
| `--color-surface-sky-deep` | Sky Backdrop | `#D8EEFC` | `rgb(216, 238, 252)` | `hsl(203, 86%, 92%)` | Light editorial callout panels and subtle accent framing. |
| `--color-pattern-wave` | Ribbon Wave Accent | `#CFE0FA` | `rgb(207, 224, 250)` | `hsl(216, 81%, 90%)` | Ultra-subtle organic ribbon linework echoed from CraneBoost's Behance banner. |
| `--color-canvas` | Pure Canvas White | `#FFFFFF` | `rgb(255, 255, 255)` | `hsl(0, 0%, 100%)` | Primary editorial page canvas (echoing *Inside Craneboost*). |
| `--color-surface-paper` | Cool Paper Neutral | `#F7F9FC` | `rgb(247, 249, 252)` | `hsl(216, 45%, 98%)` | Secondary neutral section surface for quiet separation without cards. |
| `--color-border` | Hairline Border | `#DFE6F0` | `rgb(223, 230, 240)` | `hsl(215, 36%, 91%)` | Crisp `1px` editorial rules, dividers, and form inputs. |
| `--color-ink` | Editorial Ink Black | `#0A0B0E` | `rgb(10, 11, 14)` | `hsl(225, 17%, 5%)` | `19.68:1` on White (AAA). Headlines, primary copy, high-contrast authority. |
| `--color-ink-muted` | Muted Slate Body | `#3E4856` | `rgb(62, 72, 86)` | `hsl(215, 16%, 29%)` | `9.27:1` on White (AAA). Supporting descriptions, captions, secondary metadata. |

### 5. Purposeful Motion
- Keep motion fast, physical, and quiet: `180ms`–`240ms` for interactive hover/focus feedback; `380ms`–`550ms` with `cubic-bezier(0.22, 1, 0.36, 1)` for subtle scroll reveals.
- Animate transform and opacity only (`translateY(12px)` → `0`, subtle `scale(1.02)` on artwork hover inside `overflow-hidden` frames).
- Avoid jarring parallax, bouncing icons, infinite floating decorations, or scroll-jacking.
- Always honour `@media (prefers-reduced-motion: reduce)` by disabling transforms and transitions gracefully.

### 6. Custom Components & Craftsmanship
- Build every interactive element (header bar, mobile drawer, primary/secondary buttons, portfolio showcase tiles, category filters, enquiry form controls) cleanly from centralised design tokens.
- Keep border radii disciplined and consistent (`2px`–`4px` for sharp editorial frames or `8px`–`12px` for refined controls; pill radius `9999px` only where purposeful for compact buttons/filter chips). Avoid oversized `24px+` bubbly SaaS card corners.
- Use shadows sparingly—prefer `1px` crisp hairlines and tonal surface shifts (`#FFFFFF` ↔ `#F7F9FC` ↔ `#E6F4FF` ↔ `#03245A`) over heavy drop shadows.
- Provide unmistakable `:hover`, `:active`, and `:focus-visible` outlines (`2px solid #004AAD` with `2px` offset) across all interactive controls.

### 7. Responsive Design (Desktop-First Craft, Deliberate Mobile Adaptation)
- Design compositions first at desktop (`1280px`–`1440px`), then deliberately adapt structure, spacing, and typography for tablet (`768px`–`1023px`) and mobile (`~390px`).
- Never simply shrink desktop columns; reflow asymmetric grids cleanly, keep tap targets at least `44x44px`, and ensure zero horizontal overflow at `390px`.
- Serve responsive, optimised images (`WebP`/`AVIF`, explicit `width`/`height` to prevent CLS, `loading="lazy"` below the fold, `fetchpriority="high"` on hero visual).

### 8. Originality & Anti-Generic Rules

**NEVER:**
- Reproduce Apple's website layout section by section or copy Apple's product pages.
- Use Apple's logo, branding, hardware mockups, or macOS/iOS interface screenshots.
- Copy Apple's exact navigation bar, bento cards, or product announcement templates.
- Fall back to generic AI agency clichés: excessive rounded cards, repeated three-column icon cards, random purple/blue/pink gradients, gratuitous glassmorphism, stock office photos, fake analytics dashboards, or fabricated metrics/testimonials.

**ALWAYS:**
- Let CraneBoost's real portfolio artwork, Cobalt Blue (`#004AAD`) identity, Sky Mist (`#E6F4FF`) accents, and sharp editorial typography (*Inside Craneboost* poise + *Brand Identity Designs* energy) define the brand.
- Keep the CMS-driven architecture clean: design tokens live in code, while content, section order, visibility, and approved layout variants are controlled safely via Sanity CMS without exposing arbitrary CSS to editors.

---

## Pre-Release Visual & Accessibility Checklist

Before considering any page or redesign complete, verify in a live browser across desktop (`1440px`), tablet (`768px`), and mobile (`390px`):
1. Contrast passes WCAG AA minimum (AAA targeted for body and primary brand buttons).
2. Zero broken images, zero console errors, zero horizontal overflow.
3. Keyboard navigation reaches every link, filter, menu control, and form field with visible focus rings.
4. Reduced motion disables reveal transforms cleanly.
5. Portfolio artwork is never distorted, pixelated, or obscured by heavy UI chrome.
6. The page feels unmistakably like **CraneBoost**—editorial, confident, and authentic.
