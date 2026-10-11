export type ContainerEnquiry = {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}

// Keep the existing contact API contract. The selected size is included even
// when the customer writes their own subject instead of the suggested one.
export async function sendContainerEnquiry(
  enquiry: ContainerEnquiry,
  size: string,
  clientId: string,
  request: typeof fetch = fetch,
): Promise<void> {
  const message = size === 'Not sure'
    ? enquiry.message : `Container size: ${size}\n\n${enquiry.message}`
  const response = await request('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...enquiry, message, clientId }),
  })
  const data = await response.json()
  if (!response.ok || data.success !== true) {
    throw new Error('The enquiry was not accepted')
  }
}
