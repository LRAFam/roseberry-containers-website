import { SITE_URL } from './depots'

export type ContainerPriceRow = {
  size: string
  condition: string
  startingPrice: number
  displayPrice: string
  dimensions: string
  link: string
}

export const containerPriceRows: ContainerPriceRow[] = [
  {
    size: '10ft',
    condition: 'Refurbished',
    startingPrice: 1650,
    displayPrice: 'From £1,650 + VAT',
    dimensions: '3.0m × 2.4m × 2.6m',
    link: '/container-sales/10ft-containers',
  },
  {
    size: '10ft',
    condition: 'New 1-trip',
    startingPrice: 2750,
    displayPrice: 'From £2,750 + VAT',
    dimensions: '3.0m × 2.4m × 2.6m',
    link: '/container-sales/10ft-containers',
  },
  {
    size: '20ft',
    condition: 'Low-grade used',
    startingPrice: 950,
    displayPrice: 'From £950 + VAT',
    dimensions: '6.1m × 2.4m × 2.6m',
    link: '/container-sales/20ft-containers',
  },
  {
    size: '20ft',
    condition: 'New 1-trip',
    startingPrice: 1950,
    displayPrice: 'From £1,950 + VAT',
    dimensions: '6.1m × 2.4m × 2.6m',
    link: '/container-sales/20ft-containers',
  },
  {
    size: '40ft',
    condition: 'Used',
    startingPrice: 1450,
    displayPrice: 'From £1,450 + VAT',
    dimensions: '12.2m × 2.4m × 2.6m',
    link: '/container-sales/40ft-containers',
  },
  {
    size: '40ft',
    condition: 'New 1-trip',
    startingPrice: 3100,
    displayPrice: 'From £3,100 + VAT',
    dimensions: '12.2m × 2.4m × 2.6m',
    link: '/container-sales/40ft-containers',
  },
]

export const deliveryAccessChecks = [
  {
    title: 'Entrance and route width',
    body: 'Measure the narrowest gate, lane or access point and note any tight bends on the approach.',
  },
  {
    title: 'Turning and working space',
    body: 'Share the available space for the delivery vehicle to enter, position and leave safely.',
  },
  {
    title: 'Overhead clearance',
    body: 'Identify cables, branches, canopies and buildings along the route and beside the placement area.',
  },
  {
    title: 'Ground and slope',
    body: 'The vehicle and container need firm, level ground. Tell us about soft ground, gradients, drains or weak surfaces.',
  },
  {
    title: 'Final container position',
    body: 'Mark the intended door direction and the distance from the vehicle to the set-down point.',
  },
  {
    title: 'Photos and measurements',
    body: 'Send clear photos or a short video with measurements. We use them to select the appropriate delivery vehicle.',
  },
] as const

export const deliveryEvidenceVideo = {
  name: 'Crane-assisted shipping container placement',
  description: 'A Roseberry Containers delivery vehicle lifts and positions a green shipping container on prepared level ground.',
  contentUrl: `${SITE_URL}/videos/hero.mp4`,
  thumbnailUrl: `${SITE_URL}/images/delivery/crane-placement-poster.jpg`,
  uploadDate: '2026-04-13',
  duration: 'PT22S',
  transcript: 'There is no spoken narration. A crane-assisted delivery vehicle lifts a green shipping container, moves it over the prepared placement area and lowers it onto level ground.',
} as const

export function containerOfferCatalogSchema(locationName: string) {
  return {
    '@type': 'OfferCatalog',
    name: `Shipping containers available near ${locationName}`,
    itemListElement: containerPriceRows.map(row => ({
      '@type': 'Offer',
      price: String(row.startingPrice),
      priceCurrency: 'GBP',
      url: `${SITE_URL}${row.link}`,
      itemOffered: {
        '@type': 'Product',
        name: `${row.condition} ${row.size} shipping container`,
        size: row.dimensions,
      },
    })),
  }
}

export function deliveryVideoSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    ...deliveryEvidenceVideo,
  }
}
