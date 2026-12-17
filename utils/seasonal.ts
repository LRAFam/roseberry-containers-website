// Festive theme settings. Edit this file to change the dates or wording.
// Pages are prerendered, so the date check runs in the visitor's browser.
// Preview any time of year with ?festive=1 (or switch off with ?festive=0).

export const FESTIVE = {
  // Inclusive window, month is 1–12. Wraps over New Year.
  start: { month: 12, day: 1 },
  end: { month: 1, day: 6 },
  // PLACEHOLDER: banner wording — swap for the client's own message.
  bannerText: "Season's greetings from Roseberry Containers. Our office is closed 25 December to 2 January; phone lines stay open.",
  // Christmas closure, shown in the footer and on the contact page.
  closureText: 'Christmas hours: our office is closed from Christmas Day (25 December) to 2 January. Phone lines stay open throughout.',
  bannerLinkText: 'Get a quote',
  bannerLinkTo: '/contact',
  // PLACEHOLDER: greeting card on the homepage photo.
  cardKicker: "Season's greetings",
  cardText: 'Thank you for a great year. Wishing all our customers a merry Christmas from the Roseberry team.',
  // PLACEHOLDER: line in the footer.
  footerText: 'Merry Christmas and a prosperous New Year from all at Roseberry Containers.',
}

export function isFestiveDate(date = new Date()): boolean {
  const md = (date.getMonth() + 1) * 100 + date.getDate()
  const start = FESTIVE.start.month * 100 + FESTIVE.start.day
  const end = FESTIVE.end.month * 100 + FESTIVE.end.day
  return start <= end ? md >= start && md <= end : md >= start || md <= end
}
