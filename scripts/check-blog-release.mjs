import assert from 'node:assert/strict'
import pg from 'pg'
import jwt from 'jsonwebtoken'

// These checks mutate fixtures. Refuse any non-local database or web server.
const databaseUrl = process.env.BLOG_TEST_DATABASE_URL
const baseUrl = process.env.BLOG_TEST_BASE_URL
assert.ok(databaseUrl && baseUrl, 'Set BLOG_TEST_DATABASE_URL and BLOG_TEST_BASE_URL for the isolated test environment.')
const db = new URL(databaseUrl)
const web = new URL(baseUrl)
assert.ok(['127.0.0.1', 'localhost'].includes(db.hostname) && db.pathname === '/roseberry_seo_test', 'Use only the disposable local roseberry_seo_test database.')
assert.ok(['127.0.0.1', 'localhost'].includes(web.hostname), 'Use only the local test server.')

const clientId = '11111111-1111-4111-8111-111111111111'
const otherClientId = '22222222-2222-4222-8222-222222222222'
const secret = 'roseberry-local-seo-test-only'
const cookie = `site_token=${jwt.sign({ role: 'site_admin', client_id: clientId }, secret, { expiresIn: '10m' })}`
const pool = new pg.Pool({ connectionString: databaseUrl, connectionTimeoutMillis: 3000 })
const site = 'https://www.roseberrycontainers.com'
const apiQuery = `clientId=${clientId}`
async function get(path, status = 200, options) {
  const response = await fetch(new URL(path, baseUrl), options)
  assert.equal(response.status, status, `${path}: expected ${status}, got ${response.status}`)
  return response
}
async function update(id, values, status = 200) {
  const response = await get(`/api/admin/blog/${id}`, status, { method: 'PUT', headers: { cookie, 'Content-Type': 'application/json' }, body: JSON.stringify(values) })
  return response.json()
}
function schema(html, type) {
  const entries = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1])).filter(value => value['@type'] === type)
  assert.equal(entries.length, 1, `Expected one ${type}`)
  return entries[0]
}
async function clearFixtures() {
  await pool.query('DELETE FROM blog_posts WHERE client_id = ANY($1::uuid[])', [[clientId, otherClientId]])
  await pool.query('DELETE FROM clients WHERE id = ANY($1::uuid[])', [[clientId, otherClientId]])
}
try {
  await clearFixtures()
  await pool.query('INSERT INTO clients (id) VALUES ($1), ($2)', [clientId, otherClientId])
  await pool.query(`INSERT INTO blog_posts (client_id, title, slug, excerpt, content, status, published_at, featured_image)
    SELECT $1, 'Container guide ' || n, 'fixture-' || n, 'Fixture summary ' || n,
    '## Delivery access' || chr(10) || chr(10) || 'Substantive fixture article with a [contact link](/contact).',
    'published', '2026-01-01'::timestamptz + floor(n / 3.0) * interval '1 second', '/container-20ft.jpg'
    FROM generate_series(1, 123) n`, [clientId])
  for (const [scope, slug, status, publishedAt] of [
    [clientId, 'draft-only', 'draft', null],
    [clientId, 'scheduled-only', 'published', '2099-01-01'],
    [otherClientId, 'other-client', 'published', '2026-01-01'],
  ]) await pool.query(`INSERT INTO blog_posts (client_id,title,slug,excerpt,content,status,published_at) VALUES ($1,$2,$2,'Fixture summary','Fixture body',$3,$4)`, [scope, slug, status, publishedAt])

  const maliciousTitle = '</script><script>window.blogInjected=true</script> Container guide'
  await pool.query('UPDATE blog_posts SET title=$1, content=$2 WHERE client_id=$3 AND slug=$4', [maliciousTitle, '## Safe heading\n\nReadable body <script>window.blogInjected=true</script><img src="/logo.jpg" onerror="window.blogInjected=true"><a href="javascript:alert(1)">Unsafe link</a>', clientId, 'fixture-123'])

  const capped = await (await get(`/api/blog?${apiQuery}&per_page=100`)).json()
  assert.equal(capped.posts.length, 50)
  assert.deepEqual(capped.pagination, { total: 123, page: 1, per_page: 50, last_page: 3 })
  const last = await (await get(`/api/blog?${apiQuery}&per_page=100&page=3`)).json()
  assert.equal(last.posts.length, 23)
  const allApiSlugs = new Set()
  for (let page = 1; page <= 3; page++) {
    const data = await (await get(`/api/blog?${apiQuery}&per_page=50&page=${page}`)).json()
    for (const post of data.posts) allApiSlugs.add(post.slug)
  }
  assert.equal(allApiSlugs.size, 123, 'Pagination must not skip or duplicate tied posts')
  for (const query of ['page=0', 'page=-1', 'page=1.5', 'page=abc', 'per_page=0', 'per_page=NaN', 'page=9007199254740991']) {
    await get(`/api/blog?${apiQuery}&${query}`, 400)
  }
  for (const slug of ['absent-post', 'draft-only', 'scheduled-only', 'other-client']) {
    await get(`/api/blog/${slug}?${apiQuery}`, 404)
    await get(`/blog/${slug}`, 404)
  }

  const article = await (await get('/blog/fixture-123')).text()
  assert.equal((article.match(/<title>/g) || []).length, 1)
  assert.equal((article.match(/<h1(?:\s|>)/g) || []).length, 1)
  assert.equal((article.match(/rel="canonical"/g) || []).length, 1)
  assert.ok(article.includes(`href="${site}/blog/fixture-123"`))
  assert.ok(article.includes('Safe heading') && article.includes('Readable body'), 'Article must be in server HTML')
  for (const [, json] of article.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    assert.ok(!json.includes('<'), 'JSON-LD must not close its script tag')
  }
  const rendered = article.match(/<article\b[^>]*>([\s\S]*?)<\/article>/)?.[1]
  assert.ok(rendered && !/onerror=|javascript:|<script/i.test(rendered), 'Markdown must be sanitized')
  assert.equal(schema(article, 'Article').headline, maliciousTitle)
  assert.equal(schema(article, 'Article').image, `${site}/container-20ft.jpg`)
  assert.equal(schema(article, 'BreadcrumbList').itemListElement.at(-1).item, `${site}/blog/fixture-123`)

  const first = (await pool.query('SELECT id,slug FROM blog_posts WHERE client_id=$1 AND slug=$2', [clientId,'fixture-1'])).rows[0]
  const edited = await update(first.id, { title: 'A revised container guide' })
  assert.equal(edited.slug, first.slug, 'Title edits must retain the published URL')
  await get('/blog/fixture-1')
  await update(first.id, { slug: 'accidental-url-change' }, 409)
  await update(first.id, { status: 'draft' })
  await update(first.id, { slug: 'draft-url-change' }, 409)
  await update(first.id, { status: 'published' })

  const sitemap = await (await get('/sitemap.xml')).text()
  for (const slug of allApiSlugs) assert.ok(sitemap.includes(`${site}/blog/${slug}</loc>`), `Sitemap lost ${slug}`)
  for (const slug of ['draft-only', 'scheduled-only', 'other-client']) assert.ok(!sitemap.includes(`/blog/${slug}</loc>`))
  assert.equal((sitemap.match(/<loc>/g) || []).length, 96 + 123)

  const archiveSlugs = new Set()
  for (let page = 1; page <= 7; page++) {
    const html = await (await get(`/blog${page === 1 ? '' : `?page=${page}`}`)).text()
    assert.ok(html.includes(`href="${site}/blog${page === 1 ? '' : `?page=${page}`}"`), `Page ${page} needs its own canonical`)
    for (const [, slug] of html.matchAll(/href="\/blog\/(fixture-\d+)"/g)) archiveSlugs.add(slug)
    if (page < 7) assert.ok(html.includes(`href="/blog?page=${page + 1}"`), `Page ${page} needs a crawlable next link`)
  }
  assert.equal(archiveSlugs.size, 123, 'Every published article must be reachable in server-rendered pagination')
  await get('/blog?page=8', 404)
  await get('/blog?page=-1', 404)
  await get('/blog?page=9007199254740991', 404)

  // Missing storage must be a temporary failure, never a false empty archive/404.
  await pool.query('ALTER TABLE blog_posts RENAME TO blog_posts_outage_test')
  try {
    for (const path of [`/api/blog?${apiQuery}`, `/api/blog/fixture-1?${apiQuery}`, '/blog/fixture-1', '/blog', '/sitemap.xml']) {
      const response = await get(path, 503)
      assert.equal(response.headers.get('retry-after'), '60', path)
      assert.match(response.headers.get('cache-control'), /no-store/, path)
      const body = await response.text()
      assert.ok(!body.includes('No posts published yet.'), path)
      assert.ok(!body.includes('postgresql://'), 'Do not expose connection details')
    }
  } finally { await pool.query('ALTER TABLE blog_posts_outage_test RENAME TO blog_posts') }
  console.log('Blog checks passed: 123 published fixtures, complete sitemap/archive pagination, article SSR/metadata, safe markdown/JSON-LD, stable URLs, draft/future/client isolation, 404s and 503 outage handling. Production data untouched.')
} finally {
  await clearFixtures()
  await pool.end()
}
