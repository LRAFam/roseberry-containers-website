# Blog publishing release — 4 November 2026

James can use Business → Blog to write a draft, preview and explicitly publish it to the Roseberry website. Published posts are read-only in the app; the existing website admin retains its editing workflow. Owners have blog access; members need the separate blog.read, blog.write and blog.publish permissions.

## Deployment scope

The current hosted team app has an isolated database. Its server now sends narrowly scoped, body-bound RS256 assertions to `/api/internal/blog/command` on the website. The website pins the app origin, source tenant, target tenant and public key. Assertions expire after 30 seconds; successful requests reject replay. Permissions are checked after the app authenticates the person and checks CSRF. A separate transactional receipt records the acting user/membership and makes saves and publishing idempotent. The private key is a Railway service secret, never browser code or repository content.

The website release starts from live commit `746fc390dfe2bde46bfc94d644ecf5b2cfc17320`. It adds the private endpoint, blog service and two receipt tables. Existing public pages, URLs, metadata, canonicals, redirects, rendering and sitemap implementation are preserved. The existing dynamic blog archive and sitemap expose new published posts without another build. No public article is created by this release.

The app release uses the same origin, data volume, keys and migrations as deployment `39b09449-26f1-4084-b066-b0761278f876`. A comparison of the compiled backend found only the blog route, permissions and connector changed. The banner distinguishes live blog publishing from sample business records. Images in article previews may load public HTTPS sources; scripts and other content remain restricted.

## Baseline and checks

The live website had 96 sitemap URLs and zero blog articles before release. The affected intent is authoring new articles; existing search intent is unchanged. Search Console data was unavailable because the connected service subscription had expired. No conclusions about ranking value were inferred from missing analytics. The complete live search-contract baseline is saved in `docs/seo/2026-11-04-live-search-contracts.json`. All 96 contracts matched the built release exactly, with no approved differences.

Verification includes signed assertion boundaries, active target business, tenant isolation, HTML sanitization, private drafts, stale edits, concurrent retries, immediate publication, existing account and hosted workflow tests, app typechecking and production builds. The eight publisher integration assertions, four app composer/connector tests, fourteen hosted-app checks, eighteen identity checks and app typecheck passed. The built website HTTP endpoint also passed save, privacy, preview, retry, publication and sitemap checks with a disposable local article. Live verification is recorded separately after release. A mobile walkthrough was completed during implementation; the release retains that responsive composer layout.

## Configuration and rollback

Railway service `roseberry-demo`, project `roseberry-private-demo`: `TEAM_BLOG_ENABLED=true`, `TEAM_BLOG_WEBSITE_ORIGIN=https://www.roseberrycontainers.com`, `TEAM_BLOG_WEBSITE_CLIENT_ID=c77a0537-c611-4bd0-b027-f1a37719b8eb`, and `TEAM_BLOG_PUBLISHER_PRIVATE_KEY` (secret). Website trust is in `server/utils/blogPublisherTrust.ts`. Vercel production also requires `NODE_OPTIONS=--experimental-require-module` for the existing DOMPurify/jsdom dependency. Vercel disables this Node 22 capability by default; its [documented setting](https://vercel.com/docs/functions/runtimes/node-js/advanced-node-configuration#experimental-node.js-require-of-es-module) restores the normal Node behavior. Without it, the live endpoint fails at module loading with ERR_REQUIRE_ESM. This was reproduced locally with the disabled flag, and sanitization passes with the setting enabled.

Apply `server/db/migrations/003_blog_publisher.sql` once to the existing website database. It is additive and does not modify existing content. The hosted app database and login-key state were backed up on its volume at `/data/private/backups/blog-release-20261104` before release.

To disable publishing, set `TEAM_BLOG_ENABLED=false` and restart/redeploy the app. To undo the release, redeploy the previous app image and revert this website commit (or restore the previous Vercel production deployment). Keep the app volume and original login keys. Leave the additive tables in place; dropping receipt tables would discard audit/retry history. Existing articles must be retained during rollback. Key rotation requires replacing the Railway private key and the corresponding pinned public key together.

After James publishes real articles, check indexing and matched page/query performance after 7, 14 and 28 days when Search Console access is restored. No scheduled monitoring was created.
