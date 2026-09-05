<template>
  <div>
    <Header />
    <main>
      <section class="relative overflow-hidden bg-primary-950 text-white">
        <img
          :src="heroImage"
          :alt="`Shipping containers available for sale in ${depot.name}`"
          class="absolute inset-0 h-full w-full object-cover"
          fetchpriority="high"
        >
        <div class="absolute inset-0 bg-primary-950/85"></div>
        <div class="container-custom relative z-10 py-24 md:py-32">
          <nav class="mb-6 text-sm text-gray-300" aria-label="Breadcrumb">
            <NuxtLink to="/container-sales" class="hover:text-white">Container Sales</NuxtLink>
            <span class="mx-2">/</span>
            <span class="text-amber-300">{{ depot.name }}</span>
          </nav>
          <div class="max-w-3xl">
            <p class="mb-4 text-sm font-semibold uppercase tracking-widest text-amber-400">New and used stock</p>
            <h1 class="mb-6 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">Shipping Containers for Sale in {{ depot.name }}</h1>
            <p class="mb-8 max-w-2xl text-xl leading-relaxed text-gray-200">
              Buy 10ft, 20ft and 40ft shipping containers for delivery across {{ depot.name }} and {{ depot.region }}. We confirm the container, haulage and placement costs before you order.
            </p>
            <div class="flex flex-col gap-4 sm:flex-row">
              <NuxtLink to="/contact" class="btn-primary">Get a {{ depot.name }} Delivery Quote</NuxtLink>
              <a href="tel:07793251550" class="inline-flex items-center justify-center border-2 border-white/40 px-8 py-3 font-semibold text-white transition-colors hover:border-white">Call 07793 251550</a>
            </div>
          </div>
        </div>
      </section>

      <section class="section-padding bg-white">
        <div class="container-custom">
          <div class="mx-auto mb-10 max-w-3xl text-center">
            <p class="mb-3 text-sm font-semibold uppercase tracking-widest text-amber-700">Choose your container</p>
            <h2 class="heading-lg mb-4 text-gray-900">Containers Available to Buy Near {{ depot.name }}</h2>
            <p class="text-lg leading-relaxed text-gray-600">Choose the size and condition that suits the job. Availability changes, so we confirm the exact unit and delivered price when you enquire.</p>
          </div>
          <div class="grid gap-6 md:grid-cols-3">
            <article v-for="product in products" :key="product.size" class="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-card">
              <img :src="product.image" :alt="`${product.size} shipping container for sale in ${depot.name}`" class="h-52 w-full object-cover" loading="lazy">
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

      <DepotPricingSection :location-name="depot.name" :depot-name="depot.name" />

      <section class="section-padding bg-white">
        <div class="container-custom max-w-5xl">
          <div class="grid gap-12 lg:grid-cols-2">
            <div>
              <p class="mb-3 text-sm font-semibold uppercase tracking-widest text-amber-700">Buying from Roseberry</p>
              <h2 class="heading-lg mb-5 text-gray-900">A Clear Quote Before Delivery</h2>
              <p class="mb-4 leading-relaxed text-gray-600">{{ depot.containerInfo }}</p>
              <p class="mb-6 leading-relaxed text-gray-600">Send your {{ depot.name }} delivery postcode, preferred size and a few site-access details. We will check suitable stock and provide a delivered price.</p>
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
              <h2 class="heading-md mb-4 text-gray-900">Delivery Across {{ depot.region }}</h2>
              <p class="mb-5 leading-relaxed text-gray-600">{{ depot.areaDescription }}</p>
              <p class="mb-5 leading-relaxed text-gray-600">{{ depot.deliveryInfo }}</p>
              <p class="mb-6 leading-relaxed text-gray-600">For detailed regional coverage, delivery routes, access guidance and nearby locations, see the {{ depot.name }} depot page.</p>
              <NuxtLink :to="depotPagePath(depot.slug)" class="font-semibold text-amber-700 hover:text-amber-800 hover:underline">View {{ depot.name }} depot coverage →</NuxtLink>
            </aside>
          </div>
        </div>
      </section>

      <DeliveryAccessSection
        :location-name="depot.name"
        :route-summary="depot.deliveryRoutes"
        :access-summary="depot.accessConsiderations"
      />

      <DeliveryEvidenceSection />

      <ContainerSalesFaq
        :faqs="faqs"
        :title="`Buying a Shipping Container in ${depot.name}`"
        :subtitle="`Prices, delivery and ordering information for ${depot.name} customers.`"
      />

      <section class="section-padding bg-primary-950 text-white">
        <div class="container-custom mx-auto max-w-2xl text-center">
          <h2 class="heading-lg mb-4">Get a Container Price for Your {{ depot.name }} Postcode</h2>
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
import { depotFaqs, faqPageSchema } from '~/utils/container-sales-seo'
import { containerOfferCatalogSchema, containerPriceRows } from '~/utils/container-product-data'
import { depotPagePath, depotSalesPageUrl, getDepotBySlug, SITE_URL } from '~/utils/depots'

const route = useRoute()
const slug = String(route.params.depot)
const depot = getDepotBySlug(slug)

if (!depot) {
  throw createError({ statusCode: 404, statusMessage: 'Depot not found' })
}

const canonical = depotSalesPageUrl(depot.slug)
const heroImage = depot.heroImage ?? '/container-20ft-new.jpg'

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

const faqs = [...depotFaqs(depot).slice(0, 4), ...(depot.extraFaqs ?? [])]
const description = `Buy shipping containers in ${depot.name}. New and used 10ft, 20ft and 40ft containers with delivery across ${depot.region}. View prices and request a quote.`
const pageTitle = `Shipping Containers for Sale ${depot.name} | Prices`

useHead({
  title: pageTitle,
  meta: [
    { name: 'description', content: description },
    { property: 'og:title', content: `${pageTitle} | Roseberry Containers` },
    { property: 'og:description', content: description },
    { property: 'og:url', content: canonical },
    { property: 'og:image', content: `${SITE_URL}${heroImage}` },
    { property: 'og:image:alt', content: `Shipping containers for sale in ${depot.name}` },
    { property: 'og:type', content: 'website' },
    { property: 'og:locale', content: 'en_GB' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: `${pageTitle} | Roseberry Containers` },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: `${SITE_URL}${heroImage}` },
  ],
  link: [{ rel: 'canonical', href: canonical }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: `Shipping Containers for Sale in ${depot.name}`,
        serviceType: 'Shipping Container Sales',
        url: canonical,
        areaServed: (depot.areasServed ?? [depot.name]).map(name => ({ '@type': 'Place', name })),
        provider: { '@type': 'Organization', name: 'Roseberry Containers', url: SITE_URL, telephone: '+447793251550' },
        hasOfferCatalog: containerOfferCatalogSchema(depot.name),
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
          { '@type': 'ListItem', position: 3, name: depot.name, item: canonical },
        ],
      }),
    },
    { type: 'application/ld+json', innerHTML: JSON.stringify(faqPageSchema(faqs)) },
  ],
})
</script>
