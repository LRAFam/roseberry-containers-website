<template>
  <div>
    <Header />
    <main>
      <section class="relative overflow-hidden bg-primary-950 text-white">
        <img
          src="/images/depots/leeds-hero.jpg"
          alt="Shipping containers available for sale in Leeds"
          class="absolute inset-0 h-full w-full object-cover"
          fetchpriority="high"
        >
        <div class="absolute inset-0 bg-primary-950/85"></div>
        <div class="container-custom relative z-10 py-24 md:py-32">
          <nav class="mb-6 text-sm text-gray-300" aria-label="Breadcrumb">
            <NuxtLink to="/container-sales" class="hover:text-white">Container Sales</NuxtLink>
            <span class="mx-2">/</span>
            <span class="text-amber-300">Leeds</span>
          </nav>
          <div class="max-w-3xl">
            <p class="mb-4 text-sm font-semibold uppercase tracking-widest text-amber-400">New and used stock</p>
            <h1 class="mb-6 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">Shipping Containers for Sale in Leeds</h1>
            <p class="mb-8 max-w-2xl text-xl leading-relaxed text-gray-200">
              Buy 10ft, 20ft and 40ft shipping containers for delivery across Leeds and West Yorkshire. We quote the container, haulage and placement clearly before you order.
            </p>
            <div class="flex flex-col gap-4 sm:flex-row">
              <NuxtLink to="/contact" class="btn-primary">Get a Leeds Delivery Quote</NuxtLink>
              <a href="tel:07793251550" class="inline-flex items-center justify-center border-2 border-white/40 px-8 py-3 font-semibold text-white transition-colors hover:border-white">Call 07793 251550</a>
            </div>
          </div>
        </div>
      </section>

      <section class="section-padding bg-white">
        <div class="container-custom">
          <div class="mx-auto mb-10 max-w-3xl text-center">
            <p class="mb-3 text-sm font-semibold uppercase tracking-widest text-amber-700">Choose your container</p>
            <h2 class="heading-lg mb-4 text-gray-900">Containers Available to Buy Near Leeds</h2>
            <p class="text-lg leading-relaxed text-gray-600">Choose the size and condition that suits the job. Availability changes, so we confirm the exact unit before taking an order.</p>
          </div>
          <div class="grid gap-6 md:grid-cols-3">
            <article v-for="product in products" :key="product.size" class="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-card">
              <img :src="product.image" :alt="`${product.size} shipping container for sale in Leeds`" class="h-52 w-full object-cover" loading="lazy">
              <div class="p-6">
                <h3 class="mb-2 text-2xl font-bold text-gray-900">{{ product.size }} Containers</h3>
                <p class="mb-5 text-sm leading-relaxed text-gray-600">{{ product.description }}</p>
                <ul class="mb-6 space-y-2 border-y border-gray-100 py-4 text-sm">
                  <li v-for="price in product.prices" :key="price.condition" class="flex justify-between gap-4">
                    <span class="text-gray-600">{{ price.condition }}</span>
                    <strong class="text-gray-900">{{ price.displayPrice }}</strong>
                  </li>
                </ul>
                <NuxtLink :to="product.link" class="font-semibold text-amber-700 hover:text-amber-800 hover:underline">View {{ product.size }} container details →</NuxtLink>
              </div>
            </article>
          </div>
        </div>
      </section>

      <DepotPricingSection location-name="Leeds" depot-name="Leeds" />

      <section class="section-padding bg-white">
        <div class="container-custom max-w-5xl">
          <div class="grid gap-12 lg:grid-cols-2">
            <div>
              <p class="mb-3 text-sm font-semibold uppercase tracking-widest text-amber-700">Buying from Roseberry</p>
              <h2 class="heading-lg mb-5 text-gray-900">A Clear Quote Before Delivery</h2>
              <p class="mb-6 leading-relaxed text-gray-600">Send your Leeds or West Yorkshire postcode, preferred container size and a few site-access details. We will confirm suitable stock and provide a delivered price.</p>
              <ol class="space-y-5">
                <li v-for="(step, index) in buyingSteps" :key="step.title" class="flex gap-4">
                  <span class="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-primary-950 font-bold text-amber-400">{{ index + 1 }}</span>
                  <div>
                    <h3 class="font-bold text-gray-900">{{ step.title }}</h3>
                    <p class="mt-1 text-sm leading-relaxed text-gray-600">{{ step.body }}</p>
                  </div>
                </li>
              </ol>
            </div>
            <aside class="border-t border-gray-200 pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <h2 class="heading-md mb-4 text-gray-900">Delivery Across West Yorkshire</h2>
              <p class="mb-5 leading-relaxed text-gray-600">We arrange container delivery throughout Leeds, Bradford, Wakefield, Huddersfield, Halifax, Harrogate and nearby areas. Your quote depends on the delivery postcode, vehicle access and lift requirements.</p>
              <p class="mb-6 leading-relaxed text-gray-600">For regional coverage, delivery routes and access guidance, see our Leeds depot page.</p>
              <NuxtLink to="/depots/leeds" class="font-semibold text-amber-700 hover:text-amber-800 hover:underline">View Leeds depot coverage →</NuxtLink>
            </aside>
          </div>
        </div>
      </section>

      <DeliveryEvidenceSection />

      <ContainerSalesFaq
        :faqs="faqs"
        title="Buying a Shipping Container in Leeds"
        subtitle="Prices, delivery and ordering information for Leeds customers."
      />

      <section class="section-padding bg-primary-950 text-white">
        <div class="container-custom mx-auto max-w-2xl text-center">
          <h2 class="heading-lg mb-4">Get a Container Price for Your Leeds Postcode</h2>
          <p class="mb-8 text-lg text-gray-300">Tell us the size you need and where it is going. We will confirm stock, delivery and the total price.</p>
          <div class="flex flex-col justify-center gap-4 sm:flex-row">
            <NuxtLink to="/contact" class="btn-primary">Request a Quote</NuxtLink>
            <a href="tel:07793251550" class="inline-flex items-center justify-center border-2 border-white/40 px-8 py-3 font-semibold text-white transition-colors hover:border-white">Call 07793 251550</a>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { faqPageSchema, type ContainerFaq } from '~/utils/container-sales-seo'
import { containerOfferCatalogSchema, containerPriceRows } from '~/utils/container-product-data'
import { SITE_URL } from '~/utils/depots'

const canonical = `${SITE_URL}/container-sales/leeds`

const products = [
  {
    size: '10ft',
    image: '/container-10ft-new.jpg',
    description: 'Compact secure storage for gardens, workshops and sites where space is limited.',
    link: '/container-sales/10ft-containers',
    prices: containerPriceRows.filter(row => row.size === '10ft'),
  },
  {
    size: '20ft',
    image: '/container-20ft-new.jpg',
    description: 'The most popular size for business stock, building sites and general storage.',
    link: '/container-sales/20ft-containers',
    prices: containerPriceRows.filter(row => row.size === '20ft'),
  },
  {
    size: '40ft',
    image: '/container-40ft-new.jpg',
    description: 'More capacity for bulk storage, larger projects and container conversions.',
    link: '/container-sales/40ft-containers',
    prices: containerPriceRows.filter(row => row.size === '40ft'),
  },
]

const buyingSteps = [
  { title: 'Tell us what you need', body: 'Send the size, condition and delivery postcode, along with your preferred timescale.' },
  { title: 'Confirm access and stock', body: 'We check suitable units and review the entrance, working space, ground and placement point.' },
  { title: 'Approve the delivered price', body: 'You receive a clear quote covering the container, haulage and any crane-assisted placement.' },
]

const faqs: ContainerFaq[] = [
  { question: 'How much is a shipping container in Leeds?', answer: 'Prices depend on size and condition. Published starting prices range from £950 + VAT for a low-grade used 20ft container to £3,100 + VAT for a new 1-trip 40ft container. Delivery is quoted separately for your postcode and site.' },
  { question: 'Do you sell new and used containers in Leeds?', answer: 'Yes. We supply new 1-trip, refurbished and used shipping containers in 10ft, 20ft and 40ft sizes. We confirm current stock and the condition of the unit when quoting.' },
  { question: 'Where do you deliver around Leeds?', answer: 'We arrange delivery across Leeds and West Yorkshire, including Bradford, Wakefield, Huddersfield, Halifax and surrounding areas. Contact us with your postcode for an accurate delivered price.' },
  { question: 'Can the delivery vehicle place the container on site?', answer: 'Crane-assisted placement can usually be arranged where access and working space are suitable. Send measurements, photos and details of overhead obstructions so we can confirm the right vehicle.' },
  { question: 'How do I order a container for delivery in Leeds?', answer: 'Call 07793 251550 or send an enquiry with the container size, condition, delivery postcode and required date. We will confirm stock and provide a no-obligation quote.' },
]

const description = 'Buy shipping containers in Leeds. New and used 10ft, 20ft and 40ft containers with delivery across Leeds and West Yorkshire. View prices and request a quote.'

useHead({
  title: 'Shipping Containers for Sale Leeds | Prices & Delivery',
  meta: [
    { name: 'description', content: description },
    { property: 'og:title', content: 'Shipping Containers for Sale Leeds | Roseberry Containers' },
    { property: 'og:description', content: description },
    { property: 'og:url', content: canonical },
    { property: 'og:image', content: `${SITE_URL}/images/depots/leeds-hero.jpg` },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'Shipping Containers for Sale Leeds | Roseberry Containers' },
    { name: 'twitter:description', content: description },
  ],
  link: [{ rel: 'canonical', href: canonical }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Shipping Containers for Sale in Leeds',
        serviceType: 'Shipping Container Sales',
        url: canonical,
        areaServed: { '@type': 'AdministrativeArea', name: 'Leeds and West Yorkshire' },
        provider: { '@type': 'Organization', name: 'Roseberry Containers', url: SITE_URL, telephone: '+447793251550' },
        hasOfferCatalog: containerOfferCatalogSchema('Leeds'),
      }),
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Container Sales', item: `${SITE_URL}/container-sales` },
          { '@type': 'ListItem', position: 3, name: 'Leeds', item: canonical },
        ],
      }),
    },
    { type: 'application/ld+json', innerHTML: JSON.stringify(faqPageSchema(faqs)) },
  ],
})
</script>
