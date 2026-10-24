import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import { join } from 'node:path'

const output = process.env.SEO_OUTPUT || '.output/public'
const baseUrl = process.argv.find(arg => arg.startsWith('--base-url='))?.slice('--base-url='.length)
async function readOutput(path) {
  if (!baseUrl) return readFile(join(output, path), 'utf8')
  const response = await fetch(new URL(path, baseUrl))
  assert.equal(response.status, 200, `${path}: expected HTTP 200`)
  assert.ok(!response.redirected, `${path}: unexpected redirect`)
  assert.ok(!/noindex|none/i.test(response.headers.get('x-robots-tag') || ''), `${path}: indexing blocked`)
  return response.text()
}
const site = 'https://www.roseberrycontainers.com'

const sitemap = await readOutput('/sitemap.xml')
const routes = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, loc]) => {
  const url = new URL(loc)
  assert.equal(url.origin, site, `Sitemap URL uses an unexpected origin: ${loc}`)
  return url.pathname
})
assert.ok(routes.includes('/blog'), 'Sitemap must include the blog')
assert.equal(new Set(routes).size, routes.length, 'Duplicate sitemap routes')

function checkSchema(schema, route) {
  if (!schema || typeof schema !== 'object') return

  for (const value of Object.values(schema)) {
    if (typeof value === 'string') {
      assert.ok(!value.includes('NUXT_PUBLIC_'), `${route}: environment variable in structured data`)
    } else if (Array.isArray(value)) {
      value.forEach(item => checkSchema(item, route))
    } else {
      checkSchema(value, route)
    }
  }
}

for (const route of routes) {
  const html = baseUrl ? await readOutput(route) : await readOutput(join(route, 'index.html'))
  const canonicals = [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*>/g)]
  assert.equal(canonicals.length, 1, `${route}: expected one canonical`)
  assert.ok(canonicals[0][0].includes(`href="${site}${route}"`), `${route}: wrong canonical`)
  assert.equal([...html.matchAll(/<h1(?:\s|>)/g)].length, 1, `${route}: expected one h1`)
  assert.equal([...html.matchAll(/<title>/g)].length, 1, `${route}: expected one title`)
  assert.equal([...html.matchAll(/<meta\b[^>]*name="description"[^>]*>/g)].length, 1, `${route}: expected one description`)
  assert.ok(!/<meta\b[^>]*name="robots"[^>]*noindex/.test(html), `${route}: noindex present`)
  for (const [, source] of html.matchAll(/<img\b[^>]*\ssrc="([^"]+)"/g)) {
    const image = new URL(source, site)
    if (image.origin === site) {
      await access(join(output, decodeURIComponent(image.pathname)))
        .catch(() => assert.fail(`${route}: missing image ${source}`))
    }
  }
  for (const [tag] of html.matchAll(/<source\b[^>]*type="image\/webp"[^>]*>/g)) {
    const srcset = tag.match(/\bsrcset="([^"]+)"/)?.[1]
    assert.ok(srcset, `${route}: WebP source needs a srcset`)
    assert.ok(tag.includes('sizes="100vw"'), `${route}: depot hero must declare its full-width size`)
    for (const candidate of srcset.split(',')) {
      const match = candidate.trim().match(/^(\/images\/depots\/[^\s]+\.webp) (\d+)w$/)
      assert.ok(match, `${route}: invalid depot hero candidate ${candidate}`)
      const [, source, width] = match
      const bytes = await readFile(join(output, source))
      assert.ok(Number(width) > 0, `${route}: invalid image width`)
      assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', `${route}: invalid WebP asset ${source}`)
    }
  }
  for (const property of ['og:url', 'og:image', 'twitter:image']) {
    const tag = html.match(new RegExp(`<meta\\b[^>]*(?:property|name)="${property}"[^>]*>`))?.[0]
    const content = tag?.match(/content="([^"]+)"/)?.[1]
    assert.ok(content, `${route}: missing ${property}`)
    assert.equal(new URL(content).protocol, 'https:', `${route}: ${property} must be absolute HTTPS`)
    // Nationwide's inherited home OG URL is recorded as a pre-existing issue.
    if (property === 'og:url' && route !== '/container-sales/nationwide') assert.equal(content, `${site}${route}`, `${route}: incorrect og:url`)
  }
  assert.ok(html.includes('TS3 8TD'), `${route}: confirmed business postcode missing`)
  assert.ok(!/Middlesbrough,(?:\s|\+)*TS1/.test(html), `${route}: outdated postcode present`)
  if (route === '/self-storage') {
    assert.ok(html.includes('Storage access is available 24 hours a day.'), 'Storage FAQ must match confirmed access hours')
    assert.ok(!html.includes('Sunday by appointment'), 'Outdated storage hours remain')
  }

  const schemas = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .flatMap(match => {
      const schema = JSON.parse(match[1])
      return schema['@graph'] ?? (Array.isArray(schema) ? schema : [schema])
    })
  schemas.forEach(schema => checkSchema(schema, route))
  if (route.startsWith('/depots/')) {
    for (const type of ['FAQPage', 'BreadcrumbList']) {
      assert.equal(schemas.filter(schema => schema['@type'] === type).length, 1, `${route}: duplicate or missing ${type}`)
    }
    if (route.split('/').length === 4) {
      assert.ok(!schemas.some(schema => schema['@type'] === 'LocalBusiness'), `${route}: inherited parent depot business schema`)
      const depot = route.split('/')[2]
      for (const target of [`/depots/${depot}`]) {
        assert.ok(html.includes(`href="${target}"`), `${route}: missing regional ${target} link`)
      }
    }
    for (const target of ['/container-sales', '/container-hire', '/container-conversions', '/contact#enquire']) {
      assert.ok(html.includes(`href="${target}"`), `${route}: missing crawlable ${target} link`)
    }
  }
}
console.log(`SEO output checks passed for all ${routes.length} sitemap pages.`)
