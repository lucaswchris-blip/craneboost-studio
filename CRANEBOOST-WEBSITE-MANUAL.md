# CRANEBOOST.STUDIO — Website & CMS Owner Manual

Welcome to the official owner guide for **craneboost.studio**.  
Your website is engineered so you never need to edit source code to publish new portfolio work, update services or Naira pricing packages, change homepage copy, or reorder homepage sections.

- **Live Website (Free Cloudflare Pages):** `https://craneboost-web.pages.dev` *(upgradeable anytime to `https://craneboost.studio`)*
- **CMS Admin Studio (Free Sanity Hosting):** `https://craneboost-studio.sanity.studio` *(upgradeable anytime to `https://studio.craneboost.studio`)*
- **Source Repository:** `https://github.com/lucaswchris-blip/craneboost-studio`
- **Hosting:** Cloudflare Pages (`$0` free tier)
- **CMS Backend & Image CDN:** Sanity (`$0` free tier — `sanity.io/manage`)
- **Contact Form Delivery:** Web3Forms (`$0` free tier, no custom domain needed) or Resend (`$0` free tier with custom domain)

---

## 1. How to Log Into the CMS

1. Open **`https://studio.craneboost.studio`** in any desktop or mobile web browser (completely independent of the Antigravity workspace).
2. Click **Sign in** using the Sanity account linked to your studio project (Google, GitHub, or email/password).
3. Once authenticated, the **CraneBoost CMS** sidebar opens on the left with all content areas clearly organised:
   - **Homepage Builder** — show, hide, reorder, and edit homepage sections
   - **Global Website Settings** — logos, favicon, approved brand accent token, Telegram, TikTok, Behance, email, navigation, SEO defaults
   - **About CraneBoost Page** — founder bio, portrait, CAC incorporation (`RC: 8173314`), philosophy, tools, work history
   - **Pricing Add-Ons & Terms** — package section title, optional add-ons, important notes, bottom CTA
   - **Portfolio Projects** — all case studies and artwork galleries
   - **Services** — all studio services
   - **Social Media Packages (₦)** — Starter, Growth, and Premium packages
   - **Verified Testimonials** — publish real client feedback whenever available

> **Security & Permissions:** Manage who can edit or administer content at `https://www.sanity.io/manage` → select the CraneBoost project → **Members**. Give collaborators the **Editor** role (content changes only) and keep **Administrator** strictly for owners.

---

## 2. How to Add or Edit a Portfolio Project

1. In the left sidebar, click **Portfolio Projects**.
2. Click the **Create new document (`+`)** button in the top-right (or click an existing project to edit it).
3. Fill out the tabs:
   - **Overview:**
     - **Project Title** (e.g., *Brand Identity Redesign for X*)
     - **URL Slug:** Click **Generate** (this creates `/work/your-project-slug`)
     - **Project Categories:** Select one or more matching categories (`Brand Identity`, `Social Media Design`, `Advertising Design`, `Motion Graphics`, `Digital Campaigns`, `Creative Direction`)
     - **Mark as Featured:** Toggle on to highlight the project on the homepage
     - **Display Order:** Lower numbers appear first (`1`, `2`, `3`…)
     - **Short Card Summary** and **Case Study Introduction**
     - **Original Behance Project URL:** Paste the Behance gallery link so visitors can view the original Behance presentation
   - **Images & Video Reels:** Upload Thumbnail, Cover Image, Gallery images, or Video Embeds (see Section 3 below).
   - **Case Study Details:** Add **Creative Fields**, **Tools Used**, and verified **Design Notes & Decisions**.
   - **SEO:** Optionally customize the **SEO Page Title** and **SEO Meta Description**.
4. Click **Publish** (bottom-right) to push the project live.

To **delete a project**, open the project, click the `•••` menu beside the Publish button, and choose **Delete**.

---

## 3. How to Upload Images (Sanity Image CDN)

All images uploaded in Sanity are automatically hosted on **Sanity's Global Image CDN**, resized responsively, and converted to modern WebP/AVIF formats for fast page loading.

1. Inside any **Thumbnail**, **Cover Image**, or **Project Artwork Gallery** field, click **Upload** (or drag and drop multiple JPG/PNG/WebP images at once into the gallery).
2. **Always fill in Image Alt Text** (required for accessibility and SEO) — briefly describe what is shown in the artwork (e.g., *"Cobalt blue promotional social flyer for Client X"*).
3. Optional: Click the **Crop / Hotspot** icon on an image to mark the focal point (e.g., a person's face or logo center) so thumbnails never crop awkwardly on mobile or desktop.
4. For **Project Artwork Gallery** items, pick the **Artwork Aspect Ratio** (`Square 1:1`, `Widescreen Slide 2:1`, `Landscape 16:10`, or `Portrait Poster 4:5`) that matches the artwork.

---

## 4. How to Edit Website Text, Logos, Contact Info & Brand Accent

- **Logos, Email, Telegram, TikTok, Behance, Navigation & SEO:**
  1. Open **Global Website Settings** in the left sidebar.
  2. Switch between the **Brand & Visual Tokens**, **Contact & Social Links**, **Navigation & Footer**, and **SEO Defaults** tabs.
  3. To update the brand accent colour safely within CraneBoost's verified design system, choose from the approved tokens (**CraneBoost Cobalt `#004AAD`**, **Deep Cobalt `#003A8C`**, or **Midnight Navy `#03245A`**).
  4. Click **Publish**.
- **About Page Copy & Founder Details:**
  1. Open **About CraneBoost Page**.
  2. Edit any text, portrait image, tool tag, or work-history entry and click **Publish**.
- **Verified Client Testimonials:**
  1. Open **Verified Testimonials** → click **`+`**.
  2. Enter the client's real name, role/company, and verified quote, ensure **Display on Website** is enabled, and click **Publish**. The Testimonials section appears automatically on the site once at least one verified testimonial is published.

---

## 5. How to Add or Edit Services & Pricing Packages (₦)

### Managing Services
1. Open **Services** in the left sidebar.
2. Click an existing service to edit its plain-language description, deliverables, category, display order, or button text — or click **`+`** to add a new service.
3. To temporarily hide a service without deleting it, switch **Visible on Website** to **Off**.
4. Click **Publish**.

### Managing Social Media Management Packages (₦)
1. Open **Social Media Packages (₦)** to edit **Starter (`₦50,000`)**, **Growth (`₦90,000` — Recommended)**, or **Premium (`₦150,000`)**, adjust prices, add/remove feature bullets, toggle the **Highlight as Recommended** badge, or add a new tier.
2. Open **Pricing Add-Ons & Terms** to edit the section title, subtitle, **Optional Add-Ons** (with `₦` prices), **Important Information** notes, or the bottom **"Ready to grow your brand?"** CTA.
3. Every package's **Get Started** button automatically passes the updated package name and price straight into the `/contact` enquiry form.

---

## 6. How to Change & Reorder Homepage Sections

1. Open **Homepage Builder** in the left sidebar.
2. Scroll to **Homepage Sections (Drag to Reorder)**.
3. **Reorder sections:** Grab the `⋮⋮` drag handle on the left of any section and drag it up or down to change the order on the live homepage.
4. **Show or hide a section:** Click a section to open it, then toggle **Show Section on Live Website** On or Off.
5. **Edit section content:** Update the Eyebrow, Main Heading, Supporting Description, CTA labels/destinations, Hero Showcase Images, or **Selected Portfolio Projects** references.
6. **Switch approved layouts:** Use **Approved Layout Style** (`Editorial`, `Split Composition`, `Minimal Neutral`, `Midnight Navy`) to vary visual pacing without writing CSS.
7. Click **Publish**.

---

## 7. How to Preview Drafts and Publish Changes Live

### Previewing Before Publishing
1. Edit any document in Sanity Studio — your edits save automatically as a **Draft** without changing the live website yet.
2. Click the `•••` menu next to **Publish** (or the **Preview Draft on Site** action) to open `https://craneboost.studio/preview` in a new tab and review unpublished drafts before going live.

### Publishing Live (Automated Cloudflare Pages Deployment)
1. When satisfied, click **Publish** (green button, bottom-right).
2. Sanity displays a clear **"Published"** confirmation toast.
3. Your configured **Sanity Publish Webhook** automatically calls the secure **Cloudflare Pages Deploy Hook** on `craneboost-web`.
4. Cloudflare Pages rebuilds the static Astro pages with your updated CMS data and deploys globally in roughly **45–90 seconds**.
5. Refresh `https://craneboost.studio` to see your live update.

> **Webhook Setup Reminder (One-Time Configuration):**  
> In Cloudflare Dashboard → **Workers & Pages** → **craneboost-web** → **Settings** → **Builds & deployments** → **Deploy hooks** → create a hook named `Sanity Publish Rebuild` targeting branch `main`.  
> Copy that secret URL into **Sanity Manage** (`sanity.io/manage`) → **API** → **Webhooks** → **Create webhook** → trigger on **Create / Update / Delete** (Published dataset only). Never paste this URL into frontend source code.

---

## 8. How to Request a Website Redesign or New Feature Through Antigravity

Because `craneboost.studio` separates **CMS content** (Sanity) from **design tokens and reusable UI components** (Astro + Tailwind), major redesigns never risk losing your projects, services, or copy.

When asking Antigravity for a redesign or new feature:
1. Open the repository folder (`craneboost.studio`) in Antigravity.
2. Mention the workspace design skill (`.agents/skills/apple-inspired-studio-design/SKILL.md`) and `docs/COMPONENT-ARCHITECTURE.md` so Antigravity maintains CraneBoost's Cobalt `#004AAD` identity and Apple HIG craftsmanship.
3. Example requests you can give Antigravity:
   - *"Update the Hero section layout in `HeroSection.astro` to a full-bleed dark Navy editorial layout while keeping all existing Sanity CMS fields."*
   - *"Add a new 'Case Study Metrics' optional section to `SectionRenderer.astro` and `apps/studio/schemas/homepage.ts`."*
   - *"Adjust global typography scale and section spacing in `tokens.css`."*
4. Push the updated code to GitHub (`main` branch); Cloudflare Pages deploys automatically while preserving 100% of your live Sanity CMS content.

---

## 9. How to Recover From Accidental Content Changes

### Undo Within Sanity Studio (Instant Revision History)
1. Open the edited document in Sanity Studio (`https://studio.craneboost.studio`).
2. Click the **History / Review Changes** clock icon in the top-right corner of the document pane.
3. Browse previous timestamped revisions and see exact side-by-side diffs of every changed field.
4. Click **Restore** on the clean version you want back, then click **Publish**.

### Roll Back a Website Code Deployment (Cloudflare Pages)
1. Open Cloudflare Dashboard → **Workers & Pages** → **craneboost-web** → **Deployments**.
2. Find the last known good deployment, click **`•••`** → **Rollback to this deployment**.
3. The rollback takes effect globally within seconds.

---

## 10. How to Manage Website & Content Backups

Follow this simple two-part backup routine (recommended monthly or before major launches):

### 1. Code & Design Backup (GitHub)
- Every layout, component, token, and Sanity schema is version-controlled in `https://github.com/lucaswchris-blip/craneboost-studio`.
- GitHub preserves full commit history so any file can be restored to any prior state.

### 2. Sanity CMS Content & Image Backup (Export Archive)
Run this single command from the `apps/studio` folder to save a complete portable `.tar.gz` archive of all documents and uploaded images:

```bash
cd apps/studio
npx sanity dataset export production ../../backups/craneboost-cms-backup-$(date +%Y-%m-%d).tar.gz
```

*(On Windows PowerShell:)*
```powershell
cd apps\studio
npx.cmd sanity dataset export production ..\..\backups\craneboost-cms-backup.tar.gz
```

Store exported `.tar.gz` archives safely offline or in private cloud storage (do **not** commit large archives or `.env` files to a public repository).

### Restoring From a CMS Backup
```powershell
cd apps\studio
npx.cmd sanity dataset import ..\..\backups\craneboost-cms-backup.tar.gz production --replace
```

---

## Quick Reference: Environment Variables (Cloudflare Pages Secrets)

Configure these securely in **Cloudflare Dashboard → Workers & Pages → `craneboost-web` → Settings → Variables and Secrets** (never hardcode in Git):

| Variable | Visibility | Purpose |
| :--- | :--- | :--- |
| `PUBLIC_SANITY_PROJECT_ID` | Plaintext | Your Sanity project ID |
| `PUBLIC_SANITY_DATASET` | Plaintext | `production` |
| `PUBLIC_TURNSTILE_SITE_KEY` | Plaintext | Cloudflare Turnstile public widget key |
| `SANITY_READ_TOKEN` | **Secret** | Server-only Sanity read token for Draft Preview |
| `SANITY_PREVIEW_SECRET` | **Secret** | Shared preview token protecting `/preview` |
| `RESEND_API_KEY` | **Secret** | Resend API key delivering contact enquiries to `info@craneboost.com` |
| `CONTACT_TO_EMAIL` | Plaintext | `info@craneboost.com` |
| `CONTACT_FROM_EMAIL` | Plaintext | `CraneBoost Enquiries <enquiries@craneboost.studio>` |
| `TURNSTILE_SECRET_KEY` | **Secret** | Server-side Turnstile verification secret |
