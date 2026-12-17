import { isFestiveDate } from '~/utils/seasonal'

// False during SSR/prerender and first paint, so hydration always matches.
export function useFestive() {
  const active = useState('festive-active', () => false)
  const route = useRoute()

  onMounted(() => {
    const flag = route.query.festive
    active.value = flag === '1' ? true : flag === '0' ? false : isFestiveDate()
  })

  return active
}
