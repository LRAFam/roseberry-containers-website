// True while the Christmas theme (snow, lights) is showing.
export function useFestive() {
  const { season } = useSeason()
  return computed(() => season.value === 'christmas')
}
