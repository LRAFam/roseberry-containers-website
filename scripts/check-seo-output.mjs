import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import { join, relative, sep } from 'node:path'

const output = '.output/public'
const site = 'https://www.roseberrycontainers.com'

async function htmlFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  return (await Promise.all(entries.map(entry => {
    const path = join(directory, entry.name)
    return entry.isDirectory() ? htmlFiles(path) : path.endsWith('/index.html') ? [path] : []
  }))).flat()
}

const files = [
  ...await htmlFiles(join(output, 'depots')),
  ...await htmlFiles(join(output, 'container-sales')),
  ...['container-hire', 'container-conversions', 'self-storage', 'contact'].map(path => join(output, path, 'index.html')),
]

for (const file of files) {
  const html = await readFile(file, 'utf8')
  const route = '/' + relative(output, file).split(sep).join('/').replace(/\/index\.html$/, '')
  const canonicals = [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*>/g)]
  assert.equal(canonicals.length, 1, `${route}: expected one canonical`)
  assert.ok(canonicals[0][0].includes(`href="${site}${route}"`), `${route}: wrong canonical`)
  assert.equal([...html.matchAll(/<h1(?:\s|>)/g)].length, 1, `${route}: expected one h1`)
  assert.equal([...html.matchAll(/<title>/g)].length, 1, `${route}: expected one title`)
  assert.ok(!/<meta\b[^>]*name="robots"[^>]*noindex/.test(html), `${route}: noindex present`)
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
  if (route.startsWith('/depots/')) {
    for (const type of ['FAQPage', 'BreadcrumbList']) {
      assert.equal(schemas.filter(schema => schema['@type'] === type).length, 1, `${route}: duplicate or missing ${type}`)
    }
    if (route.split('/').length === 4) {
      assert.ok(!schemas.some(schema => schema['@type'] === 'LocalBusiness'), `${route}: inherited parent depot business schema`)
    }
    for (const target of ['/container-sales', '/container-hire', '/container-conversions', '/contact#enquire']) {
      assert.ok(html.includes(`href="${target}"`), `${route}: missing crawlable ${target} link`)
    }
  }
}
console.log(`SEO output checks passed for ${files.length} commercial and regional pages.`)
