const { test } = require('node:test'), assert = require('node:assert/strict');
const fs = require('node:fs'), crypto = require('node:crypto'), ts = require('typescript'), jwt = require('jsonwebtoken'), { Pool } = require('pg');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true } }).outputText, filename);
const keys = crypto.generateKeyPairSync('rsa', { modulusLength: 2048, privateKeyEncoding: { type: 'pkcs8', format: 'pem' }, publicKeyEncoding: { type: 'spki', format: 'pem' } });
const trust = { issuer: 'https://team.example.invalid', sourceClientId: crypto.randomUUID(), clientId: crypto.randomUUID(), publicKey: keys.publicKey };
require('../server/utils/blogPublisherTrust.ts').blogPublisherTrust = trust;
const { verifyBlogPublisher } = require('../server/utils/blogPublisherAuth.ts');
const user = crypto.randomUUID(), membership = crypto.randomUUID();
function sign(raw, changes = {}, options = {}) {
  return jwt.sign({ client: trust.clientId, source: trust.sourceClientId, user, membership, version: 1, capabilities: ['blog.read', 'blog.write', 'blog.publish'], digest: crypto.createHash('sha256').update(raw).digest('hex'), ...changes }, keys.privateKey,
    { algorithm: 'RS256', issuer: trust.issuer, audience: 'roseberry-website:blog', jwtid: crypto.randomUUID(), expiresIn: 30, ...options });
}
test('publisher assertions bind the tenant, issuer, identity, capabilities, body and short expiry', () => {
  const raw = JSON.stringify({ operation: 'blogList' });
  assert.equal(verifyBlogPublisher(raw, sign(raw), trust.clientId).actor.role, 'member');
  for (const change of [{ client: crypto.randomUUID() }, { source: crypto.randomUUID() }, { user: 'invalid' }, { membership: 'invalid' }, { version: 0 }, { capabilities: ['team.manage'] }, { digest: 'tampered' }, { iat: Math.floor(Date.now()/1000) + 60 }]) {
    assert.throws(() => verifyBlogPublisher(raw, sign(raw, change), trust.clientId), /Invalid/);
  }
  for (const options of [{ issuer: 'https://wrong.invalid' }, { audience: 'wrong' }, { expiresIn: -10 }, { expiresIn: 3600 }]) assert.throws(() => verifyBlogPublisher(raw, sign(raw, {}, options), trust.clientId), /Invalid/);
  assert.throws(() => verifyBlogPublisher(raw+' ', sign(raw), trust.clientId), /Invalid/);
  assert.throws(() => verifyBlogPublisher(raw, sign(raw), crypto.randomUUID()), /Invalid/);
  assert.throws(() => verifyBlogPublisher(raw, jwt.sign({ client: trust.clientId }, 'wrong-key', { algorithm: 'HS256' }), trust.clientId), /Invalid/);
});

test('remote publishing is transactional, private until publication and safe to retry', { skip: !process.env.TEST_DATABASE_URL }, async t => {
  const url = new URL(process.env.TEST_DATABASE_URL);
  assert.equal(url.hostname, '127.0.0.1'); assert.match(url.pathname, /test/);
  const admin = new Pool({ connectionString: url.href }); const schema = `publisher_test_${Date.now()}`;
  await admin.query(`CREATE SCHEMA ${schema}`);
  Object.assign(process.env, { DATABASE_URL: url.href, PGOPTIONS: `-c search_path=${schema},public`, NODE_ENV: 'test' });
  const db = require('../server/db/pool.ts').getPool();
  try {
    await db.query('CREATE TABLE clients(id uuid PRIMARY KEY,active boolean NOT NULL DEFAULT true)');
    for (const file of ['001_blog_posts.sql', '003_blog_publisher.sql']) await db.query(fs.readFileSync(require('node:path').join(__dirname, '../server/db/migrations', file), 'utf8'));
    await db.query('INSERT INTO clients VALUES($1),($2)', [trust.clientId, trust.sourceClientId]);
    const execute = require('../server/services/blogPublisher.ts').executeBlogPublisher;
    const call = (input, claims) => { const raw = JSON.stringify(input); return execute(raw, sign(raw, claims), trust.clientId); };
    const post = { title: 'Delivery access', excerpt: 'A delivery checklist.', content: '## Access\n\nKeep the entrance clear.', category: 'guides', seo_title: null, seo_description: null, featured_image: null, tags: [] };
    const create = { operation: 'blogSave', requestId: crypto.randomUUID(), post }; let saved;
    await t.test('concurrent retries create one private draft and one audit receipt', async () => {
      const results = await Promise.all([call(create), call(create), call(create)]); saved = results[0];
      assert(results.every(r => r.id === saved.id)); assert.equal(saved.status, 'draft'); assert.equal(saved.published_at, null);
      assert.equal((await db.query('SELECT count(*)::int n FROM blog_posts')).rows[0].n, 1);
      assert.equal((await db.query('SELECT count(*)::int n FROM blog_publisher_requests')).rows[0].n, 1);
      assert.equal(await require('../server/db/repositories/blog.ts').getBlogPostBySlug(trust.clientId, saved.slug), null);
      await assert.rejects(() => call({ ...create, post: { ...post, title: 'Changed' } }), /different article/);
    });
    await t.test('replayed assertions and unauthorized capabilities are rejected', async () => {
      const raw = JSON.stringify({ operation: 'blogList' }), token = sign(raw); await execute(raw, token, trust.clientId);
      await assert.rejects(() => execute(raw, token, trust.clientId), /already been used/);
      await assert.rejects(() => call({ ...create, requestId: crypto.randomUUID() }, { capabilities: ['blog.read'] }), /Permission denied/);
      await assert.rejects(() => call({ operation: 'blogPublish', id: saved.id, revision: saved.revision, requestId: crypto.randomUUID() }, { capabilities: ['blog.read', 'blog.write'] }), /Permission denied/);
      await assert.rejects(() => call({ operation: 'blogList' }, { capabilities: ['blog.write'] }), /Permission denied/);
    });
    await t.test('previews sanitize HTML and invalid drafts cannot change publishing status', async () => {
      const preview = await call({ operation: 'blogPreview', post: { ...post, content: '<script>alert(1)</script><img src=x onerror=alert(1)>\n## Safe' } });
      assert.doesNotMatch(preview.html, /<script|onerror/);
      await assert.rejects(() => call({ ...create, requestId: crypto.randomUUID(), post: { ...post, status: 'published' } }), /Unknown article field/);
      await assert.rejects(() => call({ ...create, requestId: crypto.randomUUID(), post: { ...post, featured_image: 'javascript:alert(1)' } }), /HTTPS/);
      await assert.rejects(() => call({ operation: 'workflowApprove' }), /Invalid blog command/);
    });
    await t.test('editing retains the URL and detects concurrent edits', async () => {
      const changed = await call({ ...create, requestId: crypto.randomUUID(), id: saved.id, revision: saved.revision, post: { ...post, title: 'A clearer title' } });
      assert.equal(changed.slug, saved.slug);
      await assert.rejects(() => call({ ...create, requestId: crypto.randomUUID(), id: saved.id, revision: saved.revision }), /post changed/); saved = changed;
    });
    await t.test('foreign articles remain inaccessible', async () => {
      const foreign = (await db.query("INSERT INTO blog_posts(client_id,title,slug,excerpt,content) VALUES($1,'Other','other','Other','Other') RETURNING id", [trust.sourceClientId])).rows[0];
      await assert.rejects(() => call({ operation: 'blogRead', id: foreign.id }), /not found/);
      const list = await call({ operation: 'blogList' }); assert.equal(list.total, 1);
      await db.query('UPDATE clients SET active=false WHERE id=$1', [trust.clientId]);
      await assert.rejects(() => call({ operation: 'blogList' }), /unavailable for this business/);
      await db.query('UPDATE clients SET active=true WHERE id=$1', [trust.clientId]);
    });
    await t.test('publication is immediate, retryable and cannot overwrite a live article', async () => {
      const publish = { operation: 'blogPublish', id: saved.id, revision: saved.revision, requestId: crypto.randomUUID() };
      const a = await call(publish), b = await call(publish); assert.equal(a.id, b.id); assert.equal(new Date(a.published_at).toISOString(), b.published_at);
      assert.equal(a.status, 'published'); assert(await require('../server/db/repositories/blog.ts').getBlogPostBySlug(trust.clientId, a.slug));
      await assert.rejects(() => call({ ...create, requestId: crypto.randomUUID(), id: a.id, revision: a.revision }), /already published/);
    });
  } finally { await db.end(); await admin.query(`DROP SCHEMA ${schema} CASCADE`); await admin.end(); }
});
