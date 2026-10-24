import { listPublishedBlogPosts } from '../../db/repositories/blog'
import { blogPagination, readPublicBlog } from '../../utils/public-blog'

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const clientId = String(query.clientId ?? '')
  if (!clientId) {
    throw createError({ statusCode: 400, message: 'clientId query parameter is required' })
  }

  const { page, perPage } = blogPagination(query)
  const category = query.category ? String(query.category) : undefined

  setHeader(event, 'Cache-Control', 'no-store')
  const result = await readPublicBlog(event, () => listPublishedBlogPosts(clientId, { category, page, perPage }))
  return {
    posts: result.posts,
    pagination: {
      total: result.total,
      page,
      per_page: perPage,
      last_page: Math.max(1, Math.ceil(result.total / perPage)),
    },
  }
})
