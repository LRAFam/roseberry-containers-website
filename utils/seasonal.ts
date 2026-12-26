// Seasonal themes. Every theme repeats each year; edit dates and wording here.
// Pages are prerendered, so the date check runs in the visitor's browser (UK time).
// Preview any time with ?season=halloween, ?season=christmas, ?season=newyear or ?season=off.
// See docs/seasonal-themes.md.

export type Season = 'halloween' | 'christmas' | 'newyear'

// Inclusive windows as month * 100 + day. A start after the end wraps over New Year.
export const SEASONS: Record<Season, { start: number; end: number }> = {
  halloween: { start: 1011, end: 1031 },
  christmas: { start: 1201, end: 1225 },
  newyear: { start: 1226, end: 110 },
}

// Office closures, keyed by the year of that Christmas. Shown from 1 December to
// `lastDay`, whichever theme is on. With no entry for a year, no closure is shown,
// so old dates can never reappear.
// TODO: add 2027 once the client confirms their dates.
export const CLOSURES: Record<number, { lastDay: string; banner: string; text: string }> = {
  2026: {
    lastDay: '2027-01-02',
    banner: 'Our office is closed 25 December to 2 January; phone lines stay open.',
    text: 'Christmas hours: our office is closed from Christmas Day (25 December) to 2 January. Phone lines stay open throughout.',
  },
}

function ukDate(date: Date) {
  const iso = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(date)
  const [year, month, day] = iso.split('-').map(Number) as [number, number, number]
  return { iso, year, month, monthDay: month * 100 + day }
}

export function seasonFor(date = new Date()): Season | null {
  const { monthDay } = ukDate(date)
  for (const [season, { start, end }] of Object.entries(SEASONS)) {
    const active = start <= end ? monthDay >= start && monthDay <= end : monthDay >= start || monthDay <= end
    if (active) return season as Season
  }
  return null
}

export function closureFor(date = new Date()) {
  const { iso, year, month } = ukDate(date)
  if (month !== 12 && month !== 1) return null
  const closure = CLOSURES[month === 1 ? year - 1 : year]
  return closure && iso <= closure.lastDay ? closure : null
}

// Halloween is artwork only, so it has no wording.
export function seasonMessages(season: Season | null, date = new Date()) {
  if (season === 'christmas') {
    return {
      banner: "Season's greetings from Roseberry Containers.",
      cardKicker: "Season's greetings",
      cardText: 'Thank you for a great year. Wishing all our customers a merry Christmas from the Roseberry team.',
      footer: 'Merry Christmas and a prosperous New Year from all at Roseberry Containers.',
    }
  }
  if (season === 'newyear') {
    const { year, month } = ukDate(date)
    const newYear = month === 1 ? year : year + 1
    return {
      banner: 'Wishing all our customers a happy New Year.',
      cardKicker: `Hello ${newYear}`,
      cardText: `Thank you for your support in ${newYear - 1}. We look forward to working with you in ${newYear}.`,
      footer: `Wishing you a happy and prosperous ${newYear} from all at Roseberry Containers.`,
    }
  }
  return null
}
