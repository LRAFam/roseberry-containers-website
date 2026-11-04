import { createHash } from 'node:crypto'
import type { PoolClient } from 'pg'
import { parseBlogPostInput } from '../utils/blog-schema'
import { renderMarkdown } from '../../utils/markdown'
import { SITE_URL } from '../../utils/depots'

export type BlogActor = { client_id: string; user_id: string; membership_id: string; role: string; capabilities: string[]; version: number }
const fail = (statusCode: number, message: string) => Object.assign(new Error(message), { statusCode })
const uuid = /^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i
const fields = 'id,title,slug,excerpt,content,category,status,seo_title,seo_description,featured_image,tags,published_at,created_at,updated_at'
const operations: Record<string, string> = { blogList: 'blog.read', blogRead: 'blog.read', blogPreview: 'blog.read', blogSave: 'blog.write', blogPublish: 'blog.publish' }

function present(post: any) {
  // Content revision excludes view counts, which change when customers read a post.
  const revision = createHash('sha256').update(JSON.stringify([
    post.title, post.slug, post.excerpt, post.content, post.category, post.status,
    post.seo_title, post.seo_description, post.featured_image, post.tags, post.published_at, post.updated_at,
  ])).digest('hex')
  return { ...post, revision, url: `${SITE_URL}/blog/${encodeURIComponent(post.slug)}` }
}

function draft(value: unknown) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw fail(400, 'Add the article details.')
  const input = value as Record<string, unknown>
  const allowed = ['title', 'excerpt', 'content', 'category', 'seo_title', 'seo_description', 'featured_image', 'tags']
  if (Object.keys(input).some(key => !allowed.includes(key))) throw fail(400, 'Unknown article field.')
  const parsed = parseBlogPostInput(input)
  if (!parsed.data || parsed.error) throw fail(400, parsed.error || 'Check the article details.')
  const data = parsed.data
  if (data.content.length > 20000) throw fail(400, 'The article must be 20,000 characters or fewer.')
  if (data.tags && (data.tags.length > 20 || data.tags.some(tag => tag.length > 60))) throw fail(400, 'Use up to 20 tags of 60 characters each.')
  if (data.featured_image) {
    try {
      const image = new URL(data.featured_image, SITE_URL)
      if (image.protocol !== 'https:' || image.username || image.password || (!data.featured_image.startsWith('https://') && !/^\/(?!\/)/.test(data.featured_image))) throw Error()
    } catch { throw fail(400, 'Use an HTTPS image address or a website image path.') }
  }
  return data
}

export interface BlogPersistence {
  previous(input: any): Promise<{ result: any; matches: boolean } | undefined>
  save(input: any, result: any): Promise<void>
}

export async function executeTeamBlog(db: PoolClient, actor: BlogActor, input: any, persistence?: BlogPersistence) {
  const capability = operations[input.operation]
  if (!capability) throw fail(400, 'Unknown blog operation.')
  for (const required of ['blog.read', capability]) {
    if (actor.role !== 'owner' && !actor.capabilities.includes(required)) throw fail(403, 'Permission denied.')
  }
  if (input.operation === 'blogList') {
    const page = input.page === undefined ? 1 : input.page
    const search = input.search === undefined ? '' : input.search
    if (!Number.isSafeInteger(page) || page < 1 || page > 10000 || typeof search !== 'string' || search.length > 100) throw fail(400, 'Invalid blog search.')
    if (input.status !== undefined && !['draft', 'published'].includes(input.status)) throw fail(400, 'Invalid post status.')
    const args = [actor.client_id, `%${search.replace(/[\\%_]/g, '\\$&')}%`, input.status ?? null]
    const where = 'client_id=$1 AND (title ILIKE $2 OR excerpt ILIKE $2) AND ($3::text IS NULL OR status=$3)'
    const count = (await db.query(`SELECT count(*)::int total FROM blog_posts WHERE ${where}`, args)).rows[0].total
    const rows = (await db.query(`SELECT ${fields} FROM blog_posts WHERE ${where} ORDER BY created_at DESC,id DESC LIMIT 20 OFFSET $4`, [...args, (page - 1) * 20])).rows
    return { posts: rows.map(present), page, total: count, lastPage: Math.max(1, Math.ceil(count / 20)) }
  }
  if (input.operation === 'blogPreview') {
    const data = draft(input.post)
    return { html: renderMarkdown(data.content) }
  }
  if (input.operation === 'blogRead') {
    if (!uuid.test(input.id ?? '')) throw fail(400, 'A full post ID is required.')
    const post = (await db.query(`SELECT ${fields} FROM blog_posts WHERE client_id=$1 AND id=$2`, [actor.client_id, input.id])).rows[0]
    if (!post) throw fail(404, 'Post not found.')
    return present(post)
  }
  if (!uuid.test(input.requestId ?? '')) throw fail(400, 'A request ID is required.')
  // The caller serializes this actor; retries use a durable transactional receipt.
  const previous = persistence ? await persistence.previous(input) : (await db.query('SELECT result,request_input=$4::jsonb matches FROM team_actions WHERE client_id=$1 AND user_id=$2 AND request_key=$3', [actor.client_id, actor.user_id, input.requestId, JSON.stringify(input)])).rows[0]
  if (previous) {
    if (!previous.matches) throw fail(409, 'This request already belongs to different article details.')
    return previous.result
  }
  let existing: any
  if (input.id !== undefined) {
    if (!uuid.test(input.id)) throw fail(400, 'A full post ID is required.')
    existing = (await db.query(`SELECT ${fields} FROM blog_posts WHERE client_id=$1 AND id=$2 FOR UPDATE`, [actor.client_id, input.id])).rows[0]
    if (!existing) throw fail(404, 'Post not found.')
    if (input.revision !== present(existing).revision) throw fail(409, 'This post changed. Reopen it before saving or publishing.')
    if (existing.status !== 'draft') throw fail(409, 'This post is already published. Open the live article to check it.')
  }
  let post: any
  if (input.operation === 'blogPublish') {
    if (!existing) throw fail(400, 'Save and preview a draft before publishing.')
    // Validate saved content as well as submissions; never publish blank legacy drafts.
    draft(Object.fromEntries(['title', 'excerpt', 'content', 'category', 'seo_title', 'seo_description', 'featured_image', 'tags'].map(key => [key, existing[key]])))
    post = (await db.query(`UPDATE blog_posts SET status='published',published_at=COALESCE(published_at,NOW()),updated_at=NOW() WHERE client_id=$1 AND id=$2 RETURNING ${fields}`, [actor.client_id, existing.id])).rows[0]
  } else {
    const data = draft(input.post)
    if (existing) {
      post = (await db.query(`UPDATE blog_posts SET title=$3,excerpt=$4,content=$5,category=$6,seo_title=$7,seo_description=$8,featured_image=$9,tags=$10,updated_at=NOW() WHERE client_id=$1 AND id=$2 RETURNING ${fields}`, [actor.client_id, existing.id, data.title, data.excerpt, data.content, data.category, data.seo_title ?? null, data.seo_description ?? null, data.featured_image ?? null, data.tags ?? []])).rows[0]
    } else {
      const base = data.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 120) || 'post'
      // Serialize slug allocation across team sessions; the unique index remains authoritative.
      await db.query('SELECT pg_advisory_xact_lock(hashtext($1))', [`blog:${actor.client_id}`])
      let slug = base, suffix = 1
      while ((await db.query('SELECT 1 FROM blog_posts WHERE client_id=$1 AND slug=$2', [actor.client_id, slug])).rowCount) slug = `${base}-${++suffix}`
      post = (await db.query(`INSERT INTO blog_posts(client_id,title,slug,excerpt,content,category,status,seo_title,seo_description,featured_image,tags) VALUES($1,$2,$3,$4,$5,$6,'draft',$7,$8,$9,$10) RETURNING ${fields}`, [actor.client_id, data.title, slug, data.excerpt, data.content, data.category, data.seo_title ?? null, data.seo_description ?? null, data.featured_image ?? null, data.tags ?? []])).rows[0]
    }
  }
  const result = present(post)
  if (persistence) {
    await persistence.save(input, result)
  } else {
    await db.query(`INSERT INTO team_actions(client_id,user_id,membership_id,kind,arguments,status,membership_version,request_key,request_input,result,completed_at) VALUES($1,$2,$3,$4,$5::jsonb,'completed',$6,$7,$8::jsonb,$9::jsonb,NOW())`, [actor.client_id, actor.user_id, actor.membership_id, input.operation === 'blogPublish' ? 'blog.publish' : 'blog.save', JSON.stringify({ id: post.id, title: post.title }), actor.version, input.requestId, JSON.stringify(input), JSON.stringify(result)])
    await db.query('INSERT INTO team_audit(client_id,actor_id,action,target_id) VALUES($1,$2,$3,$4)', [actor.client_id, actor.user_id, input.operation === 'blogPublish' ? 'blog.published' : 'blog.saved', post.id])
  }
  return result
}
