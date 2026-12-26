import assert from 'node:assert/strict'
import { closureFor, seasonFor, seasonMessages } from '../utils/seasonal.ts'
import { sendContainerEnquiry } from '../utils/submitContainerEnquiry.ts'

// UK time: British Summer Time applies at the start of the Halloween window, GMT at the end.
for (const [date, expected] of [
  ['2026-10-10T22:59:59Z', null],
  ['2026-10-10T23:00:00Z', 'halloween'],
  ['2026-10-31T23:59:59Z', 'halloween'],
  ['2026-11-01T00:00:00Z', null],
  ['2026-12-25T23:59:59Z', 'christmas'],
  ['2026-12-26T00:00:00Z', 'newyear'],
  ['2027-01-10T23:59:59Z', 'newyear'],
  ['2027-01-11T00:00:00Z', null],
  ['2027-07-01T12:00:00Z', null],
  ['2027-10-10T22:59:59Z', null],
  ['2027-10-10T23:00:00Z', 'halloween'],
  ['2027-10-31T23:59:59Z', 'halloween'],
  ['2027-11-01T00:00:00Z', null],
  ['2027-12-01T00:00:00Z', 'christmas'],
  ['2027-12-26T00:00:00Z', 'newyear'],
]) assert.equal(seasonFor(new Date(date)), expected, date)
assert.ok(closureFor(new Date('2026-12-26T12:00:00Z')))
assert.ok(closureFor(new Date('2027-01-02T23:59:59Z')))
assert.equal(closureFor(new Date('2027-01-03T00:00:00Z')), null)
assert.notEqual(closureFor(new Date('2027-12-10T12:00:00Z')), closureFor(new Date('2026-12-10T12:00:00Z')))
for (const date of ['2026-12-27T12:00:00Z', '2027-01-05T12:00:00Z']) {
  assert.equal(seasonMessages('newyear', new Date(date)).cardKicker, 'Hello 2027')
}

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
