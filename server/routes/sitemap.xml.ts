import { buildSitemapXml } from '~/utils/sitemap'
import { listPublishedBlogSlugs } from '../db/repositories/blog'
import { readPublicBlog } from '../utils/public-blog'

export default defineEventHandler(async (event) => {
  const clientId = useRuntimeConfig(event).public.clientId
  const posts = await readPublicBlog(event, () => {
    if (!clientId) throw new Error('Blog client is not configured')
    return listPublishedBlogSlugs(clientId)
  })
  const blogEntries = posts.map(post => ({
    loc: `/blog/${encodeURIComponent(post.slug)}`,
    changefreq: 'monthly' as const,
    priority: 0.75,
  }))
  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  setHeader(event, 'Cache-Control', 'public, max-age=300')
  return buildSitemapXml(blogEntries)
})
