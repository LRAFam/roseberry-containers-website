# Deployment Guide

## Quick Deployment Options

### 1. Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repository at [vercel.com](https://vercel.com)

### 2. Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build and deploy
npm run build
netlify deploy --prod
```

Use the Nuxt server deployment on Netlify. Uploading only `.output/public` omits the blog article server, admin and contact APIs.

### Static hosting

This project needs a Nuxt server for blog articles, admin and contact APIs. Do not
deploy only `.output/public` or use `nuxt generate` as a replacement for the full
site. Keep the existing Vercel integration and deployment configuration.

Use Node 22 (22.12 or later) for builds. `package.json` and `.nvmrc` select the
supported Node 22 major; the locked DOM sanitizer dependencies exclude Node 23.
The Vercel artifact must use `nodejs22.x`. Keep the dependency lockfile unchanged
unless a dependency update has its own review and regression checks.

## Environment Variables

Create a `.env` file in the project root (see `.env.example` for a template).

### Server-only (never expose to the browser)

| Variable | Description |
|---|---|
| `DATABASE_URL` | Railway Postgres connection string — same DB as assistant in Phase 1 |
| `SITE_JWT_SECRET` | Signs `site_token` cookie for all admin (CRM + blog) — generate with `openssl rand -hex 32` |
| `INTERNAL_API_KEY` | Optional — auth for `POST /api/internal/leads` from assistant |
| `GOOGLE_SERVICE_ACCOUNT_JSON` | Optional — service account JSON for Search Console sync |
| `GSC_SITE_URL` | Optional — e.g. `sc-domain:roseberrycontainers.com` |
| `RESEND_API_KEY` | Resend API key for contact form emails |
| `RESEND_FROM_EMAIL` | Verified sender, e.g. `notifications@roseberrycontainers.com` |
| `NOTIFICATION_EMAIL` | Inbox for enquiries, e.g. `james@roseberrycontainers.com` |

### Public (client-side safe)

| Variable | Description |
|---|---|
| `NUXT_PUBLIC_API_BASE` | Roseberry Assistant API URL for chat only (e.g. `https://roseberry-assistant-production.up.railway.app`) |
| `NUXT_PUBLIC_CLIENT_ID` | Client UUID — scopes blog posts and public API requests |
| Canonical origin | Fixed by `SITE_URL` in `utils/depots.ts`; do not set a preview host or a variable name as the canonical URL |
| `NUXT_PUBLIC_PLAUSIBLE_DOMAIN` | Plausible Analytics domain, `roseberrycontainers.com`. Redeploy after setting. Add Plausible goals named exactly `Enquiry sent`, `Phone click`, `WhatsApp click` and `Email click` |
| `NUXT_PUBLIC_GA_ID` | Google Analytics 4 measurement ID, e.g. `G-XXXXXXXXXX` (optional; sets cookies, so add a consent banner first) |
| `NUXT_PUBLIC_TRUSTPILOT_BUSINESS_UNIT_ID` | Trustpilot Business Unit ID for the TrustBox widget |
| `NUXT_PUBLIC_TRUSTPILOT_DOMAIN` | Your Trustpilot domain (default: `roseberrycontainers.co.uk`) |

Do **not** commit `.env` — it is git-ignored.

### Architecture note

Blog, CRM admin, contact form, and website CMS APIs are served by **this Nuxt app** (`/api/contact`, `/api/blog`, `/api/admin/*`). The assistant API handles AI chat, voice/social automation, and the slim briefing dashboard only.

See [docs/INTEGRATION.md](docs/INTEGRATION.md) for the full boundary.

## SEO release verification

The current review is in `docs/releases/2026-10-24-blog-review.txt` on branch
`codex/roseberry-blog-review`, based directly on the verified live commit
`9fb4a1fcb2b8ac06b517393949f64505d33aaae8`. It excludes the earlier depot image
changes. The 18 October record is historical evidence, not this release's test
report. The original working directory contains older homepage work and unrelated
pending edits; do not use that checkout as the release source.

Build with `npm run build`. The build now fails when a required prerender fails.
The approved blog/sitemap change keeps them fully
server-rendered; verify them through HTTP because build success cannot prove
database connectivity or publishing freshness.

With the production build running locally on port 3000:

```bash
npm run check:seo -- --base-url=http://127.0.0.1:3000
npm run check:seo-preservation -- --base-url http://127.0.0.1:3000
npm run check:homepage
```

For Vercel output, set `SEO_OUTPUT=.vercel/output/static` when running `check:seo`.
The preservation check protects the 96 saved live URLs, content, headings,
metadata, links, images, structured data and robots.txt. Its exact-value exception
file contains only the reviewed blog origin correction. Never recapture the
baseline simply to make a failing check pass.

Run `npm run check:blog` against a disposable local PostgreSQL database named
`roseberry_seo_test`. It requires the blog migration and a `clients(id uuid primary
key)` fixture table. Set `BLOG_TEST_DATABASE_URL` and `BLOG_TEST_BASE_URL` for the
test process; start the local Nuxt server with the matching `NUXT_DATABASE_URL`,
`NUXT_PUBLIC_CLIENT_ID=11111111-1111-4111-8111-111111111111`, and
`NUXT_SITE_JWT_SECRET=roseberry-local-seo-test-only`. These are fixture identifiers,
never production credentials. The script refuses non-local targets, creates and
removes its own fixture posts, and briefly renames the fixture table to simulate
an outage. Do not use an existing development database with valuable content.

Review the complete diff, deploy only the intended release branch through the
existing Vercel integration after authorization, and confirm the deployed commit.
Keep previews protected by the hosting provider. After deployment, recheck all
96 live URLs, blog/API error statuses, sitemap, robots and existing redirects;
confirm new blog publication appears in both the archive and sitemap.

## Pre-Deployment Checklist

- [ ] Run analytics migration: `npm run db:migrate -- 002_analytics.sql`
- [ ] Set `DATABASE_URL` and `SITE_JWT_SECRET` on the **website** deployment (Vercel/Railway)
- [ ] Set `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `NOTIFICATION_EMAIL` on **Vercel** — contact form emails will not arrive without them
- [ ] Confirm `NUXT_PUBLIC_CLIENT_ID` is set to the Roseberry client UUID from the assistant platform
- [ ] Verify chatbot (James) responds correctly via the production API
- [ ] Test all pages and links
- [ ] Test mobile responsiveness
- [ ] Add Google Analytics / tracking (optional)
- [ ] Set up custom domain name
- [ ] Submit sitemap to Google Search Console (`/sitemap.xml`)

## Post-Deployment

1. **Test the live site** on multiple devices
2. **Run Lighthouse audit** in Chrome DevTools
3. **Submit sitemap** to Google Search Console
4. **Set up SSL certificate** (usually automatic with modern hosts)
5. **Monitor contact form** submissions

## Custom Domain

Most hosting providers offer simple domain configuration:

1. Add your domain in the hosting dashboard
2. Update DNS records at your domain registrar
3. Enable SSL (usually automatic)

## Performance Tips

- Consider using the Nuxt Image module for automatic image optimisation
- Enable caching headers in production (already partially configured via `routeRules` in `nuxt.config.ts`)
- Use a CDN for static assets

## Support

For issues or questions about the website code, refer to the main README.md file.
