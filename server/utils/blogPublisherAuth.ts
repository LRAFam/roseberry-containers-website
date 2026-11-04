import { createHash } from 'node:crypto'
import jwt from 'jsonwebtoken'
import { blogPublisherTrust } from './blogPublisherTrust'

const uuid = /^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i
const capabilities = ['blog.read', 'blog.write', 'blog.publish']
const fail = () => Object.assign(new Error('Invalid blog publisher assertion.'), { statusCode: 401 })

export function verifyBlogPublisher(raw: string, assertion: string, clientId: string, trust: { issuer: string; sourceClientId: string; clientId: string; publicKey: string } = blogPublisherTrust) {
  try {
    const value = jwt.verify(assertion, trust.publicKey, { algorithms: ['RS256'], issuer: trust.issuer, audience: 'roseberry-website:blog', maxAge: '30s', clockTolerance: 2 })
    if (typeof value === 'string') throw fail()
    const now = Math.floor(Date.now() / 1000)
    if (clientId !== trust.clientId || value.client !== clientId || value.source !== trust.sourceClientId
      || !Number.isInteger(value.iat) || !Number.isInteger(value.exp) || value.iat! > now + 2 || value.exp! - value.iat! > 30
      || !uuid.test(value.jti ?? '') || !uuid.test(value.user ?? '') || !uuid.test(value.membership ?? '')
      || !Number.isSafeInteger(value.version) || value.version < 1
      || !Array.isArray(value.capabilities) || value.capabilities.some((c: unknown) => typeof c !== 'string' || !capabilities.includes(c))
      || value.digest !== createHash('sha256').update(raw).digest('hex')) throw fail()
    return { nonce: value.jti!, expiresAt: new Date((value.exp! + 2) * 1000), source: trust.sourceClientId,
      actor: { client_id: clientId, user_id: value.user as string, membership_id: value.membership as string,
        role: 'member', capabilities: value.capabilities as string[], version: value.version as number } }
  } catch { throw fail() }
}
