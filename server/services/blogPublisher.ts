import { getPool } from '../db/pool'
import { verifyBlogPublisher } from '../utils/blogPublisherAuth'
import { executeTeamBlog } from './teamBlog'

const fail = (statusCode: number, message: string) => Object.assign(new Error(message), { statusCode })
const fields: Record<string, string[]> = {
  blogList: ['operation', 'page', 'search', 'status'], blogRead: ['operation', 'id'],
  blogPreview: ['operation', 'post'], blogSave: ['operation', 'requestId', 'id', 'revision', 'post'],
  blogPublish: ['operation', 'requestId', 'id', 'revision'],
}

export async function executeBlogPublisher(raw: string, assertion: string, clientId: string) {
  const identity = verifyBlogPublisher(raw, assertion, clientId)
  let input: any
  try { input = JSON.parse(raw) } catch { throw fail(400, 'Invalid blog command.') }
  if (!input || Array.isArray(input) || typeof input !== 'object' || !Object.hasOwn(fields, input.operation)
    || Object.keys(input).some(key => !fields[input.operation].includes(key))) throw fail(400, 'Invalid blog command.')
  const db = await getPool().connect()
  try {
    await db.query('BEGIN')
    await db.query("SET LOCAL statement_timeout = '8s'")
    if (!(await db.query('SELECT id FROM clients WHERE id=$1 AND active', [clientId])).rowCount) throw fail(403, 'Website publishing is unavailable for this business.')
    await db.query('DELETE FROM blog_publisher_nonces WHERE expires_at < now()')
    const accepted = await db.query('INSERT INTO blog_publisher_nonces(nonce,expires_at) VALUES($1,$2) ON CONFLICT DO NOTHING RETURNING nonce', [identity.nonce, identity.expiresAt])
    if (!accepted.rowCount) throw fail(401, 'This blog request has already been used.')
    const actor = identity.actor
    // Serialize an actor's retries before checking their durable request receipt.
    await db.query('SELECT pg_advisory_xact_lock(hashtext($1))', [`publisher:${clientId}:${identity.source}:${actor.user_id}`])
    const key = [clientId, identity.source, actor.user_id]
    const result = await executeTeamBlog(db, actor, input, {
      previous: async command => (await db.query('SELECT result,request_input=$5::jsonb matches FROM blog_publisher_requests WHERE client_id=$1 AND source_id=$2 AND actor_id=$3 AND request_id=$4', [...key, command.requestId, JSON.stringify(command)])).rows[0],
      save: async (command, result) => { await db.query('INSERT INTO blog_publisher_requests(client_id,source_id,actor_id,request_id,membership_id,membership_version,operation,request_input,result) VALUES($1,$2,$3,$4,$5,$6,$7,$8::jsonb,$9::jsonb)', [...key, command.requestId, actor.membership_id, actor.version, command.operation, JSON.stringify(command), JSON.stringify(result)]) },
    })
    await db.query('COMMIT')
    return result
  } catch (error) { await db.query('ROLLBACK'); throw error }
  finally { db.release() }
}
