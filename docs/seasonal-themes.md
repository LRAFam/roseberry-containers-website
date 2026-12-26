# Seasonal themes

All dates and wording live in `utils/seasonal.ts`. Themes switch on and off by themselves every year (UK time).

| Theme | Dates | Shows | Preview |
| --- | --- | --- | --- |
| Halloween | 11–31 October | Homepage web, bats and pumpkin artwork | `/?season=halloween` |
| Christmas | 1–25 December | Snow, lights, banner, greeting card, footer line | `/?season=christmas` |
| New Year | 26 December – 10 January | Green and gold banner, greeting card, footer line | `/?season=newyear` |

`/?season=off` previews the normal site.

## Each year

Add the office closure dates to `CLOSURES` before 1 December. With no entry for that year, no closure notice is shown.

Artwork: `public/images/seasonal/halloween-corner.png`. Christmas is drawn in code (`components/Festive*.vue`).
