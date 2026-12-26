import { closureFor, seasonFor, seasonMessages, SEASONS, type Season } from '~/utils/seasonal'

// Everything is empty during SSR/prerender and first paint, so hydration always matches.
export function useSeason() {
  const season = useState<Season | null>('season', () => null)
  const closure = useState<ReturnType<typeof closureFor>>('season-closure', () => null)
  const route = useRoute()

  function refresh() {
    const preview = String(route.query.season ?? '')
    season.value = preview === 'off' ? null : preview in SEASONS ? preview as Season : seasonFor()
    closure.value = closureFor()
  }
  onMounted(refresh)

  return { season, closure, messages: computed(() => seasonMessages(season.value)), refresh }
}
