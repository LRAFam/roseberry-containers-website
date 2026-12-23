export type TrackedEvent = 'Enquiry sent' | 'Phone click' | 'WhatsApp click' | 'Email click'

// Send only the event and fixed labels. Never pass form contents: they are personal data.
export function trackEvent(name: TrackedEvent, props: Record<string, string> = {}) {
  if (!import.meta.client) return
  try {
    window.plausible?.(name, { props })
    window.gtag?.('event', name.toLowerCase().replaceAll(' ', '_'), props)
  } catch {
    // Tracking must never interrupt an enquiry or a call.
  }
}

export function contactEventForHref(href: string): TrackedEvent | null {
  if (href.startsWith('tel:')) return 'Phone click'
  if (href.startsWith('mailto:')) return 'Email click'
  if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) return 'WhatsApp click'
  return null
}
