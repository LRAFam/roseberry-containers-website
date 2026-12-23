import { depotPageUrl, SITE_URL } from './depots'
import { containerOfferCatalogSchema } from './container-product-data'

// Checked on Trustpilot 23 December 2026. Update both figures together.
export const TRUSTPILOT_RATING = {
  ratingValue: 4.7,
  reviewCount: 30,
  bestRating: 5,
} as const

export const BUSINESS_ADDRESS = {
  streetAddress: 'Westerby Rd',
  addressLocality: 'Middlesbrough',
  addressRegion: 'Teesside',
  postalCode: 'TS3 8TD',
  addressCountry: 'GB',
} as const

export type ContainerFaq = {
  question: string
  answer: string
}

export const containerSalesFaqs: ContainerFaq[] = [
  {
    question: 'How much does a shipping container cost in the UK?',
    answer: 'Prices depend on size, condition and delivery location. 20ft low-grade used containers start from £950 + VAT, 10ft refurbished units from £1,650 + VAT, and 40ft used containers from £1,450 + VAT. New 1-trip containers start from £1,950 + VAT (20ft), £2,750 + VAT (10ft) and £3,100 + VAT (40ft). Contact Roseberry Containers for an accurate quote tailored to your requirements.',
  },
  {
    question: 'What is a 1-trip shipping container?',
    answer: 'A 1-trip container has carried cargo once from the manufacturer. It usually has less wear than a used container and is often chosen for offices, conversions and long-term storage.',
  },
  {
    question: 'What is the difference between Grade A and Grade B used containers?',
    answer: 'Grade A used containers are structurally sound, wind and watertight, with only minor cosmetic wear. Grade B containers are fully functional and watertight but show more visible surface wear such as dents, surface rust or faded paint. Both are inspected before sale.',
  },
  {
    question: 'What sizes of shipping containers can I buy?',
    answer: 'Roseberry Containers supply 10ft, 20ft and 40ft shipping containers for sale. The 20ft is the most popular size for general storage and site use. Hi-cube and side-opening variants are also available. Contact us for availability.',
  },
  {
    question: 'How much does container delivery cost?',
    answer: 'UK delivery typically adds £250–£700 + VAT depending on your location, access and whether a crane lift is required. We provide a clear delivery quote upfront with no hidden costs.',
  },
  {
    question: 'Are your containers wind and watertight?',
    answer: 'Yes. Every container we sell, whether 1-trip new or used, is inspected to ensure it is structurally sound, wind and watertight before despatch.',
  },
  {
    question: 'Do I need planning permission for a shipping container?',
    answer: 'In most cases a container used temporarily on private land does not require planning permission, but permanent placement or use in front gardens may need approval. We recommend checking with your local council if unsure.',
  },
  {
    question: 'How do I get a quote?',
    answer: 'Call us on 07793 251550 or submit an enquiry through our website. We respond the same day with a clear quote covering the container, delivery and VAT.',
  },
]

export function aggregateRatingSchema() {
  return {
    '@type': 'AggregateRating',
    ratingValue: String(TRUSTPILOT_RATING.ratingValue),
    reviewCount: String(TRUSTPILOT_RATING.reviewCount),
    bestRating: String(TRUSTPILOT_RATING.bestRating),
  }
}

export function faqPageSchema(faqs: ContainerFaq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }
}

export function localBusinessProvider() {
  return {
    '@type': 'LocalBusiness',
    name: 'Roseberry Containers',
    url: SITE_URL,
    telephone: '+447793251550',
    image: `${SITE_URL}/logo.jpg`,
    aggregateRating: aggregateRatingSchema(),
    address: {
      '@type': 'PostalAddress',
      ...BUSINESS_ADDRESS,
    },
  }
}

export type DepotSchemaInput = {
  slug: string
  name: string
  region: string
  addressLocality: string
  addressRegion: string
  streetAddress?: string
  postalCode?: string
  areasServed?: string[]
  heroImage?: string
  deliveryRoutes: string
  accessConsiderations: string
}

export function depotFaqs(depot: Pick<DepotSchemaInput, 'name' | 'region' | 'addressLocality' | 'deliveryRoutes' | 'accessConsiderations'>): ContainerFaq[] {
  const locality = depot.addressLocality || depot.name
  return [
    {
      question: `How much does a shipping container cost in ${depot.name}?`,
      answer: `Prices depend on size and condition. 20ft low-grade used containers start from £950 + VAT, with new 1-trip 20ft units from £1,950 + VAT. Delivery from our ${depot.name} depot across ${depot.region} typically adds £250–£700 + VAT. Call Roseberry Containers on 07793 251550 for a quote tailored to your ${locality} postcode.`,
    },
    {
      question: `Do you deliver shipping containers to ${depot.name}?`,
      answer: `Yes. We deliver 10ft, 20ft and 40ft shipping containers from our ${depot.name} depot across ${depot.region} and surrounding areas. Most local postcodes can be reached within 2–4 working days of order confirmation.`,
    },
    {
      question: `What sizes of shipping containers can I buy near ${depot.name}?`,
      answer: `We supply 10ft, 20ft and 40ft shipping containers from our ${depot.name} depot. New 1-trip and quality used grades are available. The 20ft container is the most popular size for general storage and site use.`,
    },
    {
      question: `How do I get a quote for a container in ${depot.name}?`,
      answer: `Call us on 07793 251550 or submit an enquiry through our website. We respond the same day with a clear quote covering the container, delivery to your ${locality} address and VAT.`,
    },
    {
      question: `Which routes do you use for container delivery from ${depot.name}?`,
      answer: `Our common ${depot.name} delivery routes are ${depot.deliveryRoutes} The final route depends on your postcode, vehicle access and any local restrictions.`,
    },
    {
      question: `What site access is needed for a container delivery near ${depot.name}?`,
      answer: `We confirm site access before every ${depot.name} delivery. ${depot.accessConsiderations} Send the entrance width, turning space, overhead clearance, ground condition, placement distance and site photos so we can choose the right vehicle.`,
    },
  ]
}

export function depotBreadcrumbSchema(depot: Pick<DepotSchemaInput, 'slug' | 'name'>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Container Sales',
        item: `${SITE_URL}/container-sales`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Nationwide Depots',
        item: `${SITE_URL}/container-sales/nationwide`,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: depot.name,
        item: depotPageUrl(depot.slug),
      },
    ],
  }
}

export function depotLocalBusinessSchema(depot: DepotSchemaInput) {
  const areas = depot.areasServed?.length
    ? depot.areasServed.map(name => ({ '@type': 'Place', name }))
    : [{ '@type': 'Place', name: `${depot.name}, ${depot.region}` }]

  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: `Roseberry Containers | ${depot.name}`,
    description: `Buy shipping containers near ${depot.name}, ${depot.region}. Roseberry Containers supply 10ft, 20ft and 40ft containers with fast local delivery.`,
    url: depotPageUrl(depot.slug),
    telephone: '+447793251550',
    priceRange: '£950–£3,100 plus VAT and delivery',
    image: depot.heroImage ? `${SITE_URL}${depot.heroImage}` : `${SITE_URL}/logo.jpg`,
    address: {
      '@type': 'PostalAddress',
      ...(depot.streetAddress ? { streetAddress: depot.streetAddress } : {}),
      addressLocality: depot.addressLocality,
      addressRegion: depot.addressRegion,
      ...(depot.postalCode ? { postalCode: depot.postalCode } : {}),
      addressCountry: 'GB',
    },
    areaServed: areas,
    parentOrganization: {
      '@type': 'Organization',
      name: 'Roseberry Containers',
      url: SITE_URL,
    },
    hasOfferCatalog: containerOfferCatalogSchema(depot.name),
    aggregateRating: aggregateRatingSchema(),
  }
}

export function townFaqs(town: {
  name: string
  parentDepotName: string
}): ContainerFaq[] {
  return [
    {
      question: `How much does a shipping container cost in ${town.name}?`,
      answer: `Prices depend on size and condition. 20ft low-grade used containers start from £950 + VAT, with new 1-trip 20ft units from £1,950 + VAT. Delivery from our ${town.parentDepotName} depot to ${town.name} typically adds £250–£700 + VAT. Call Roseberry Containers on 07793 251550 for a quote to your postcode.`,
    },
    {
      question: `Do you deliver shipping containers to ${town.name}?`,
      answer: `Yes. We deliver 10ft, 20ft and 40ft shipping containers to ${town.name} from our ${town.parentDepotName} depot. Delivery dates depend on stock, the postcode and suitable vehicle access. We confirm the date before booking.`,
    },
    {
      question: `Is there a Roseberry Containers depot in ${town.name}?`,
      answer: `Stock for ${town.name} is held at our ${town.parentDepotName} depot. We deliver direct to your site, so you get clear local delivery pricing without needing a separate ${town.name} yard.`,
    },
    {
      question: `How do I get a quote for a container in ${town.name}?`,
      answer: `Call us on 07793 251550 or submit an enquiry through our website. Include the size, condition, delivery postcode and access details so we can quote the container, delivery to ${town.name} and VAT.`,
    },
    {
      question: `What access information do you need for delivery in ${town.name}?`,
      answer: `We check access before every ${town.name} delivery. Send the narrowest entrance width, available turning space, overhead clearance, ground condition, intended container position and clear site photos so we can select the appropriate vehicle.`,
    },
  ]
}

export function townBreadcrumbSchema(town: {
  slug: string
  name: string
  parentDepotSlug: string
  parentDepotName: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Container Sales',
        item: `${SITE_URL}/container-sales`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Nationwide Depots',
        item: `${SITE_URL}/container-sales/nationwide`,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: town.parentDepotName,
        item: depotPageUrl(town.parentDepotSlug),
      },
      {
        '@type': 'ListItem',
        position: 5,
        name: town.name,
        item: `${SITE_URL}/depots/${town.parentDepotSlug}/${town.slug}`,
      },
    ],
  }
}

export function townServiceSchema(town: {
  slug: string
  name: string
  parentDepotSlug: string
  parentDepotName: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Shipping Container Sales in ${town.name}`,
    description: `Buy 10ft, 20ft and 40ft shipping containers for sale in ${town.name}, delivered from Roseberry Containers' ${town.parentDepotName} depot.`,
    url: `${SITE_URL}/depots/${town.parentDepotSlug}/${town.slug}`,
    serviceType: 'Shipping Container Sales',
    areaServed: { '@type': 'Place', name: town.name },
    hasOfferCatalog: containerOfferCatalogSchema(town.name),
    provider: {
      '@type': 'LocalBusiness',
      name: `Roseberry Containers | ${town.parentDepotName}`,
      url: depotPageUrl(town.parentDepotSlug),
      telephone: '+447793251550',
      parentOrganization: {
        '@type': 'Organization',
        name: 'Roseberry Containers',
        url: SITE_URL,
      },
    },
  }
}
