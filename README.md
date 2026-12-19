# CraneBoost (`craneboost.studio`)

Official website and editable Sanity CMS for **CraneBoost** (`CRANEBOOST LIMITED`, RC: 8173314) — Social Media Management & Creative Design Studio based in Lagos, Nigeria.

- **Website:** `https://craneboost.studio`
- **CMS Admin:** `https://studio.craneboost.studio`
- **Behance Portfolio:** `https://www.behance.net/cranebostudios`

## Stack

- **Frontend (`apps/web`):** Astro 5 + TypeScript + Tailwind CSS v4 + Cloudflare Pages adapter
- **CMS (`apps/studio`):** Sanity Studio v3 + Sanity Image CDN
- **Hosting & DNS:** Cloudflare Pages (`craneboost-web` & `craneboost-studio`) + Cloudflare Turnstile
- **Enquiry Delivery:** Serverless `/api/contact` endpoint with Resend + Cloudflare Turnstile + honeypot validation

## Local Development

```bash
# Install dependencies
npm --prefix apps/web install
npm --prefix apps/studio install

# Run website locally (http://localhost:4321)
npm run dev:web

# Run Sanity Studio locally (http://localhost:3333)
npm run dev:studio

# Production builds
npm run build:web
npm run build:studio
```

## Documentation

- **Owner CMS Guide:** [CRANEBOOST-WEBSITE-MANUAL.md](./CRANEBOOST-WEBSITE-MANUAL.md)
- **Component & Design Tokens:** [docs/COMPONENT-ARCHITECTURE.md](./docs/COMPONENT-ARCHITECTURE.md)
- **Workspace Design Skill:** [.agents/skills/apple-inspired-studio-design/SKILL.md](./.agents/skills/apple-inspired-studio-design/SKILL.md)
