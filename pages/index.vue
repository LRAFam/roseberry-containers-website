<template>
  <HomeRedesign />
</template>

<script setup lang="ts">
import { aggregateRatingSchema, BUSINESS_ADDRESS } from '~/utils/container-sales-seo'
import { DEPOT_COUNT } from '~/utils/depots'

useSeoMeta({
  title: 'Buy Shipping Containers | New & Used | UK Wide Delivery | Roseberry Containers',
  description: `Buy shipping containers from Roseberry Containers. New 1-trip and quality used 10ft, 20ft and 40ft containers. ${DEPOT_COUNT} UK depots, nationwide delivery, hire and conversions.`,
  ogTitle: 'Buy Shipping Containers | New & Used | Roseberry Containers',
  ogDescription: `New 1-trip and quality used shipping containers, with ${DEPOT_COUNT} UK depots and nationwide delivery.`,
  ogUrl: 'https://www.roseberrycontainers.com/',
  ogImage: 'https://www.roseberrycontainers.com/images/hero-bg.jpg',
  ogImageAlt: 'Shipping containers at a Roseberry Containers depot',
  ogType: 'website',
  ogLocale: 'en_GB',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Buy Shipping Containers | New & Used | Roseberry Containers',
  twitterDescription: `New 1-trip and quality used shipping containers, with ${DEPOT_COUNT} UK depots and nationwide delivery.`,
  twitterImage: 'https://www.roseberrycontainers.com/images/hero-bg.jpg',
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://www.roseberrycontainers.com/' }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': ['LocalBusiness', 'Store'],
        name: 'Roseberry Containers',
        description: 'Buy shipping containers, new 1-trip and quality used containers. Container hire, self storage and bespoke conversions. Nationwide delivery across the UK.',
        url: 'https://www.roseberrycontainers.com',
        telephone: '+447793251550',
        email: 'james@roseberrycontainers.com',
        image: 'https://www.roseberrycontainers.com/logo.jpg',
        priceRange: '££',
        aggregateRating: aggregateRatingSchema(),
        address: {
          '@type': 'PostalAddress',
          ...BUSINESS_ADDRESS,
        },
        areaServed: [
          { '@type': 'Country', name: 'United Kingdom' }
        ],
        hasMap: 'https://maps.google.com/?q=Roseberry+Containers+Middlesbrough',
        sameAs: [
          'https://www.roseberrycontainers.com',
          'https://www.trustpilot.com/review/roseberrycontainers.com',
        ],
      })
    }
  ]
})

</script>
