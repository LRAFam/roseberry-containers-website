// The campaign runs through Halloween in Europe/London (BST ends 25 October).
export const HALLOWEEN_START = Date.parse('2026-10-10T23:00:00Z')
export const HALLOWEEN_END = Date.parse('2026-11-01T00:00:00Z')
export function halloweenIsActive(now: Date = new Date()): boolean {
  const time = now.getTime()
  return time >= HALLOWEEN_START && time < HALLOWEEN_END
}
