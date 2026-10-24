import type { H3Event } from 'h3'

/** Do not turn a database outage into an empty archive or a missing article. */
export async function readPublicBlog<T>(event: H3Event, read: () => Promise<T>): Promise<T> {
  try {
    return await read()
  } catch {
    // Database errors may contain credentials or SQL; keep the public response generic.
    setHeader(event, 'Cache-Control', 'no-store')
    setHeader(event, 'Retry-After', '60')
    throw createError({ statusCode: 503, statusMessage: 'Blog temporarily unavailable' })
  }
}

export function blogPagination(query: Record<string, unknown>) {
  const page = query.page === undefined ? 1 : Number(query.page)
  const requestedSize = query.per_page === undefined ? 12 : Number(query.per_page)
  if (!Number.isSafeInteger(page) || page < 1 || !Number.isSafeInteger(requestedSize) || requestedSize < 1) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid pagination' })
  }
  const perPage = Math.min(50, requestedSize)
  if (!Number.isSafeInteger((page - 1) * perPage)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid pagination' })
  }
  return { page, perPage }
}
