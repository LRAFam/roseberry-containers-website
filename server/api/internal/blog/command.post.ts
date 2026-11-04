import { executeBlogPublisher } from '../../../services/blogPublisher'

export default defineEventHandler(async event => {
  setResponseHeaders(event, { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow' })
  try {
    const authorization = getHeader(event, 'authorization') ?? ''
    if (!authorization.startsWith('Bearer ') || authorization.length > 8192) throw Object.assign(new Error('Blog publisher authentication required.'), { statusCode: 401 })
    if (Number(getHeader(event, 'content-length') ?? 0) > 98304) throw Object.assign(new Error('Article is too large.'), { statusCode: 413 })
    const raw = await readRawBody(event)
    if (!raw || Buffer.byteLength(raw) > 98304) throw Object.assign(new Error('Invalid article request.'), { statusCode: 400 })
    return await executeBlogPublisher(raw, authorization.slice(7), String(useRuntimeConfig(event).public.clientId))
  } catch (error: any) {
    const status = Number.isInteger(error.statusCode) && error.statusCode >= 400 && error.statusCode < 500 ? error.statusCode : 503
    setResponseStatus(event, status)
    return { error: status === 503 ? 'Blog publishing is temporarily unavailable. Retry the saved request.' : error.message }
  }
})
