import { getBlogPostBySlug, incrementBlogViewCount } from '../../db/repositories/blog'
import { readPublicBlog } from '../../utils/public-blog'

export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')
  const clientId = String(getQuery(event).clientId ?? '')
  if (!clientId) {
    throw createError({ statusCode: 400, message: 'clientId query parameter is required' })
  }
  if (!slug) {
    throw createError({ statusCode: 404, message: 'Post not found' })
  }

  setHeader(event, 'Cache-Control', 'no-store')
  const post = await readPublicBlog(event, () => getBlogPostBySlug(clientId, slug, true))
  if (!post) {
    throw createError({ statusCode: 404, message: 'Post not found' })
  }

  await incrementBlogViewCount(clientId, slug).catch(() => undefined)
  return post
})
