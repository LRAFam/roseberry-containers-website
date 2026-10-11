import assert from 'node:assert/strict'
import { halloweenIsActive } from '../utils/halloween.ts'
import { sendContainerEnquiry } from '../utils/submitContainerEnquiry.ts'

for (const [date, expected] of [
  ['2026-10-10T22:59:59Z', false],
  ['2026-10-10T23:00:00Z', true],
  ['2026-10-25T01:30:00Z', true],
  ['2026-10-31T23:59:59Z', true],
  ['2026-11-01T00:00:00Z', false],
  ['2027-10-31T12:00:00Z', false],
]) assert.equal(halloweenIsActive(new Date(date)), expected, date)

const form = { name: 'Test', email: 'test@example.com', phone: '', subject: 'My project', message: 'Delivery access question' }
let sent
const success = async (url, options) => {
  assert.equal(url, '/api/contact')
  assert.equal(options.method, 'POST')
  assert.equal(options.headers['Content-Type'], 'application/json')
  sent = JSON.parse(options.body)
  return Response.json({ success: true }, { status: 201 })
}
await sendContainerEnquiry(form, '20ft', 'test-client', success)
assert.equal(sent.clientId, 'test-client')
assert.equal(sent.subject, 'My project')
assert.equal(sent.message, 'Container size: 20ft\n\nDelivery access question')
assert.equal(form.message, 'Delivery access question')
await sendContainerEnquiry(form, 'Not sure', 'test-client', success)
assert.equal(sent.message, form.message)
for (const response of [
  Response.json({ message: 'Unavailable' }, { status: 503 }),
  Response.json({ success: false }),
  new Response('Invalid response'),
]) await assert.rejects(sendContainerEnquiry(form, '20ft', 'test-client', async () => response))
await assert.rejects(sendContainerEnquiry(form, '20ft', 'test-client', async () => { throw new Error('Offline') }))
console.log('Seasonal date boundaries and contact success, payload preservation, API failure and network failure checks passed. No messages sent.')
