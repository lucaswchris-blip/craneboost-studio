# CRANEBOOST STUDIO — Website & CMS Owner Manual

Welcome to the official owner guide for **CraneBoost Studio**.  
Your website is engineered so you never need to edit source code to publish new portfolio work, update services or Naira pricing packages, review client enquiries, change homepage copy, or reorder homepage sections.

- **Live Website (Free Cloudflare Pages):** `https://craneboost-studio.pages.dev` *(upgradeable anytime to `https://craneboost.studio`)*
- **CMS Admin Studio (Free Sanity Hosting):** `https://craneboost-studio.sanity.studio` *(upgradeable anytime to `https://studio.craneboost.studio`)*
- **Source Repository:** `https://github.com/lucaswchris-blip/craneboost-studio`
- **Hosting:** Cloudflare Pages (`$0` free tier — project name `craneboost-studio`)
- **CMS Backend & Image CDN:** Sanity (`$0` free tier — project `x0ql6e1n` at `sanity.io/manage`)
- **Primary Contact Email:** `craneboost@gmail.com` *(configurable via environment variables — do not rely on the expired `craneboost.com` domain)*
- **Client Enquiries Storage & Instant Alerts (Live Now — \$0):** Every `/contact` submission is automatically saved into **Cloudflare D1 SQL Database** (`craneboost-enquiries` → `enquiries` table in your Cloudflare Dashboard under **Storage & Databases → D1 SQL Database**) **and** sent instantly to your **Telegram** via your CraneBoost Telegram Bot (`TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID`). Can also mirror into **Sanity Studio → Project Enquiries (Inbox)** when `SANITY_WRITE_TOKEN` is added.

---

## 1. How to Log Into the CMS

1. Open **`https://craneboost-studio.sanity.studio`** in any desktop or mobile web browser (completely independent of Antigravity).
2. Click **Sign in** using the Sanity account linked to your studio project (Google, GitHub, or email/password).
3. Once authenticated, the **CraneBoost Studio CMS** sidebar opens on the left:
   - **Project Enquiries (Inbox)** — every website quote request submitted via `/contact` (client name, business, email, WhatsApp number, service, budget, timeline, project description, and status tracker: New / Replied / Proposal Sent / Won / Archived)
   - **Homepage Builder** — show, hide, reorder, and edit homepage sections (Hero, Services Overview, Selected Work, Why CraneBoost, Creative Process, Monthly Packages, One-Time Creative Projects, Trust & Clarity, Testimonials, Final CTA)
   - **Global Website Settings** — logos, favicon, approved brand accent token, email (`craneboost@gmail.com`), Telegram, optional WhatsApp direct link, TikTok, Behance, navigation, SEO defaults
   - **About CraneBoost Page** — founder bio, portrait, CAC incorporation (`RC: 8173314`), philosophy, tools, creative track record
   - **Pricing, One-Time Offers & Terms** — section titles, **One-Time Creative Projects** starting offers (`₦10,000+`), optional add-ons, important notes, bottom CTA
   - **Portfolio Projects** — all case studies, 5 portfolio categories, artwork galleries, and Behance links
   - **Services** — all individual service descriptions grouped into CraneBoost Studio's 3 main categories
   - **Social Media Packages (₦)** — Starter (`₦100,000`), Growth (`₦175,000` — Recommended), and Growth Plus (`₦250,000`)
   - **Verified Testimonials** — publish genuine client feedback whenever available (never populate fabricated testimonials)

> **Security & Permissions:** Manage collaborators at `https://www.sanity.io/manage` → select project `x0ql6e1n` → **Members**. Assign **Editor** to team members and reserve **Administrator** strictly for owners.

---

## 2. How to Review Client Project Enquiries

1. Open **`https://craneboost-studio.sanity.studio`** and click **Project Enquiries (Inbox)** at the top of the sidebar.
2. Every submission from `https://craneboost-studio.pages.dev/contact` appears with:
   - Full Name & Business Name
   - Email Address & Client WhatsApp Number
   - Service Required & Selected Package / Starting Offer
   - Estimated Budget (₦) & Preferred Delivery Timeline
   - Project Description & Optional Reference Links
3. Update the **Status** dropdown (`New` → `Replied` → `Proposal Sent` → `Project Won` → `Archived`) and add private **Internal Notes** as you follow up with the client.

> **Free Instant Telegram Alerts (Recommended):**  
> Create a free bot with `@BotFather` on Telegram, tap **Start** in your new bot, get your numeric Chat ID from `@userinfobot`, and add `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` as **Secret** variables in Cloudflare Pages → `craneboost-studio` → **Settings** → **Variables and Secrets**. Every new enquiry will arrive in Telegram in under 1 second with a one-tap WhatsApp reply link.

---

## 3. How to Add or Edit a Portfolio Project

1. In the left sidebar, click **Portfolio Projects**.
2. Click **`+`** (Create new document) or click an existing project to edit it.
3. Fill out the tabs:
   - **Overview:** Project Title, URL Slug (`Generate`), Categories (`Motion Graphics`, `Social Media Designs`, `Flyers and Advertising`, `Brand Identity`, `Campaign Design`), Featured toggle, Display Order, Short Card Summary, Case Study Introduction, and Original Behance Project URL.
   - **Images & Video Reels:** Upload Thumbnail, Cover Image, Project Artwork Gallery images, or Video Embeds. Always add clear **Image Alt Text**.
   - **Case Study Details:** Add **Client Industry**, **Project Objective**, **Creative Direction**, **Design or Animation Process**, **Final Deliverables**, **Related CraneBoost Service**, Tools Used, and Design Decisions (only factual details—never fabricate client results).
   - **SEO:** Customize SEO Title and Meta Description if needed.
4. Click **Publish** (bottom-right) to push the project live.

---

## 4. How to Update Pricing & Packages (Centralised Control)

You can update prices without hunting across multiple files:

1. **In Sanity CMS (Live No-Code Updates):**
   - Open **Social Media Packages (₦)** to update **Starter (`₦100,000`)**, **Growth (`₦175,000` — Recommended)**, or **Growth Plus (`₦250,000`)** — including monthly price, posts/stories count summary, included deliverables, what is not included, and request instructions.
   - Open **Pricing, One-Time Offers & Terms** to update **One-Time Creative Projects** (`Flyer Design` from `₦10,000`, `Social Media Design Bundle` from `₦15,000`, `Motion Graphics` from `₦15,000`, `Promotional Campaign Package` Custom quotation), optional add-ons, and policy notes.
2. **In Code Fallback Defaults (One Single File):**
   - All default prices, starting offers, budget dropdown ranges, and package labels live in one central file: `apps/web/src/config/pricing.ts`.

---

## 5. How to Edit Website Text, Email, WhatsApp Link & Logos

1. Open **Global Website Settings** in Sanity Studio.
2. Edit:
   - **Contact Email:** Default is `craneboost@gmail.com` (also configurable via `PUBLIC_CONTACT_EMAIL` and `CONTACT_TO_EMAIL` in Cloudflare Pages).
   - **Telegram:** `+234 816 154 5269` (`https://t.me/+2348161545269`).
   - **Optional Business WhatsApp Direct Link:** Once you confirm a dedicated WhatsApp business number, enter **WhatsApp Business Number** and **WhatsApp Direct Link** (`https://wa.me/234...`) in **Global Website Settings** (or set `PUBLIC_WHATSAPP_NUMBER` and `PUBLIC_WHATSAPP_URL` in Cloudflare Pages). The website automatically shows the direct WhatsApp button on the Contact page and Footer once configured.
   - **Approved Brand Accent Token:** Choose between **CraneBoost Cobalt (`#004AAD`)**, **Deep Cobalt (`#003A8C`)**, or **Midnight Navy (`#03245A`)**.
3. Click **Publish**.

---

## 6. How to Change & Reorder Homepage Sections

1. Open **Homepage Builder** in Sanity Studio.
2. Drag the `⋮⋮` handle beside any section to reorder sections on the live homepage.
3. Click any section to edit headings, copy, CTA labels, featured project references, or toggle **Show Section on Live Website** On/Off.
4. Click **Publish**.

---

## 7. Automated Publishing to Cloudflare Pages

When you click **Publish** in Sanity Studio:
1. Sanity saves your published content.
2. Your **Sanity Publish Webhook** triggers the **Cloudflare Pages Deploy Hook** on `craneboost-studio`.
3. Cloudflare Pages rebuilds and publishes the updated static site in ~60 seconds.

> **One-Time Webhook Setup:**  
> In Cloudflare Dashboard → **Workers & Pages** → **`craneboost-studio`** → **Settings** → **Builds & deployments** → **Deploy hooks** → create a hook named `Sanity Publish Rebuild` on branch `main`.  
> Paste that secret hook URL into **Sanity Manage** (`https://www.sanity.io/manage`) → project `x0ql6e1n` → **API** → **Webhooks** → **Create webhook** (Trigger on Create / Update / Delete for Published documents). Never paste this URL in frontend code.

---

## 8. Enabling Privacy-Conscious Conversion Analytics (Optional)

The website already includes built-in conversion event tracking for:
- `homepage_visit`
- `portfolio_project_click`
- `service_page_visit`
- `pricing_section_view`
- `contact_button_click`
- `enquiry_form_submission`
- `whatsapp_click`

To turn on live reporting with **zero cookies and zero fabricated numbers**:
- **Option 1 (Free Tier — Umami Cloud):** Create a free account at [cloud.umami.is](https://cloud.umami.is), add your website, copy the Website ID, and add `PUBLIC_UMAMI_WEBSITE_ID` in Cloudflare Pages → `craneboost-studio` → **Settings** → **Variables and Secrets**.
- **Option 2 (Plausible Analytics):** Add `PUBLIC_PLAUSIBLE_DOMAIN` (e.g., `craneboost-studio.pages.dev` or `craneboost.studio`) in Cloudflare Pages environment variables.

---

## 9. How to Recover From Mistakes & Manage Backups

- **Undo Content Changes in Sanity:** Open any document → click the **History (clock)** icon → pick an earlier revision → click **Restore** → **Publish**.
- **Roll Back a Website Deploy:** In Cloudflare Dashboard → **Workers & Pages** → `craneboost-studio` → **Deployments** → click `•••` on any previous deploy → **Rollback to this deployment**.
- **Export Full CMS Backup (Documents + Images):**
  ```powershell
  cd apps\studio
  npx.cmd sanity dataset export production ..\..\backups\craneboost-cms-backup.tar.gz
  ```

---

## 10. Moving to a Custom Domain Later (e.g., `craneboost.studio`)

When you purchase a domain later, nothing needs to be rebuilt:
1. In Cloudflare Dashboard → **Workers & Pages** → **`craneboost-studio`** → **Custom domains** → **Set up a custom domain** → enter `craneboost.studio` (and `www.craneboost.studio`).
2. Update `PUBLIC_SITE_URL` in Cloudflare Pages variables to `https://craneboost.studio` and redeploy.
3. Optional: Point `studio.craneboost.studio` to Sanity Studio via Sanity Manage → **API** → **CORS origins** & custom Studio hostname.

---

## Quick Reference: Cloudflare Pages Environment Variables (`craneboost-studio`)

Configure these in **Cloudflare Dashboard → Workers & Pages → `craneboost-studio` → Settings → Variables and Secrets**:

| Variable | Visibility | Purpose |
| :--- | :--- | :--- |
| `PUBLIC_SITE_URL` | Plaintext | `https://craneboost-studio.pages.dev` (update when custom domain is connected) |
| `PUBLIC_SANITY_PROJECT_ID` | Plaintext | `x0ql6e1n` |
| `PUBLIC_SANITY_DATASET` | Plaintext | `production` |
| `PUBLIC_CONTACT_EMAIL` | Plaintext | `craneboost@gmail.com` |
| `CONTACT_TO_EMAIL` | Plaintext | `craneboost@gmail.com` |
| `PUBLIC_TURNSTILE_SITE_KEY` | Plaintext | Cloudflare Turnstile public site key |
| `TURNSTILE_SECRET_KEY` | **Secret** | Server-side Turnstile spam verification secret |
| `TELEGRAM_BOT_TOKEN` | **Secret** | Telegram Bot token from `@BotFather` for instant enquiry alerts |
| `TELEGRAM_CHAT_ID` | **Secret** | Your numeric Telegram Chat ID from `@userinfobot` (supports comma-separated IDs) |
| `SANITY_WRITE_TOKEN` | **Secret** | Server-only Sanity Editor token that saves `/contact` enquiries into Sanity Studio Inbox |
| `WEB3FORMS_ACCESS_KEY` | **Secret** | Optional free email alert key (web3forms.com) sending enquiries to `craneboost@gmail.com` |
| `RESEND_API_KEY` | **Secret** | Optional Resend email API key (once custom sending domain is verified) |
| `PUBLIC_WHATSAPP_NUMBER` | Plaintext | Optional confirmed WhatsApp display number (e.g., `+234 ...`) |
| `PUBLIC_WHATSAPP_URL` | Plaintext | Optional confirmed WhatsApp link (e.g., `https://wa.me/234...`) |
| `PUBLIC_PLAUSIBLE_DOMAIN` | Plaintext | Optional Plausible analytics domain |
| `PUBLIC_UMAMI_WEBSITE_ID` | Plaintext | Optional Umami Cloud website ID |
| `SANITY_READ_TOKEN` | **Secret** | Optional Sanity read token for `/preview` unpublished drafts |
| `SANITY_PREVIEW_SECRET` | **Secret** | Optional preview secret protecting `/preview` |
