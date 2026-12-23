import { contactEventForHref, trackEvent } from '~/utils/trackEvent'

type PlausibleFn = ((...args: unknown[]) => void) & { q?: unknown[] }

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    plausible?: PlausibleFn
  }
}

function shouldTrackPath(path: string): boolean {
  return !path.startsWith('/admin')
}

function loadPlausible(domain: string) {
  // Queue events sent before the script has loaded.
  const queued: PlausibleFn = (...args) => { (queued.q ||= []).push(args) }
  window.plausible ||= queued

  const script = document.createElement('script')
  script.defer = true
  script.dataset.domain = domain
  script.dataset.exclude = '/admin, /admin/**'
  script.src = 'https://plausible.io/js/script.exclusions.js'
  document.head.appendChild(script)
}

function loadGa4(measurementId: string, router: ReturnType<typeof useRouter>) {
  window.dataLayer = window.dataLayer || []
  function gtag(..._args: unknown[]) {
    // Google's tag ignores plain arrays; it needs the arguments object.
    window.dataLayer!.push(arguments)
  }
  window.gtag = gtag

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
  document.head.appendChild(script)

  gtag('js', new Date())
  gtag('config', measurementId, { send_page_view: false })

  const trackPage = (path: string) => {
    if (!shouldTrackPath(path)) return
    gtag('config', measurementId, {
      page_path: path,
    })
  }

  trackPage(router.currentRoute.value.fullPath)
  router.afterEach((to) => trackPage(to.fullPath))
}

function trackContactLinks() {
  document.addEventListener('click', (event) => {
    const link = (event.target as Element | null)?.closest?.('a[href]')
    const name = contactEventForHref(link?.getAttribute('href') ?? '')
    if (name && shouldTrackPath(window.location.pathname)) trackEvent(name)
  }, { capture: true })
}

export default defineNuxtPlugin(() => {
  if (!import.meta.client) return

  const config = useRuntimeConfig()
  const router = useRouter()
  const plausibleDomain = config.public.plausibleDomain
  const gaId = config.public.gaId

  if (plausibleDomain) loadPlausible(plausibleDomain)
  if (gaId) loadGa4(gaId, router)
  if (plausibleDomain || gaId) trackContactLinks()
})
