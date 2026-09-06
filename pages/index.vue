<template>
  <div class="homepage refined-page">
    <a href="#main-content" class="home-skip">Skip to content</a>
    <Header />
    <main id="main-content">
      <HeroSection />

      <section class="home-assurances" aria-label="Why choose Roseberry">
        <div class="container-custom assurance-grid">
          <div><p><strong>UK depots</strong>{{ DEPOT_COUNT }} depots across the UK</p></div>
          <div><p><strong>Container stock</strong>New and used containers</p></div>
          <div><p><strong>Delivery</strong>Delivery to your location</p></div>
          <div><p><strong>Advice by phone</strong>Help choosing your container</p></div>
        </div>
      </section>

      <FeaturesSection />

      <section class="home-range section-padding" aria-labelledby="range-title">
        <div class="container-custom">
          <div class="range-heading">
            <div><h2 id="range-title">Container sizes</h2></div>
            <NuxtLink to="/container-sales">View all containers <span aria-hidden="true">→</span></NuxtLink>
          </div>
          <div class="range-grid">
            <NuxtLink v-for="c in containers" :key="c.size" :to="c.link" class="range-card">
              <img :src="c.image" :alt="c.size + ' shipping container'" width="600" height="400" loading="lazy">
              <div class="range-content"><p class="home-label">{{ c.subtitle }}</p><h3>{{ c.size }}</h3>
                <p class="range-dimensions">{{ c.specs[0] }} <span>External dimensions</span></p>
                <p class="range-use">{{ c.specs[1] }}</p>
                <span class="range-link">View container</span>
              </div>
            </NuxtLink>
          </div>
        </div>
      </section>

      <DepotLinksSection />

      <section class="home-enquiry">
        <div class="container-custom">
          <div><h2>Ask about a container</h2><p>Tell us what you need to store and where you need it.<br>We’ll help you choose a container and arrange delivery.</p></div>
          <NuxtLink to="#contact" class="enquiry-button">Send an enquiry</NuxtLink>
        </div>
      </section>

      <ClientOnly>
        <TrustpilotSection />
      </ClientOnly>
      <ContactSection />
    </main>
    <Footer />
  </div>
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

const containers = [
  {
    size: '10ft Container',
    subtitle: 'Compact storage',
    image: '/container-10ft.jpg',
    link: '/container-sales/10ft-containers',
    specs: ['2.99m × 2.44m × 2.59m', 'Perfect for gardens & workshops', 'Available new 1-trip or used', 'Sale & hire available'],
  },
  {
    size: '20ft Container',
    subtitle: 'Most popular size',
    image: '/container-20ft.jpg',
    link: '/container-sales/20ft-containers',
    specs: ['6.06m × 2.44m × 2.59m', 'Ideal for business storage', 'Available new 1-trip or used', 'Sale & hire available'],
  },
  {
    size: '40ft Container',
    subtitle: 'Maximum capacity',
    image: '/container-40ft.jpg',
    link: '/container-sales/40ft-containers',
    specs: ['12.19m × 2.44m × 2.59m', 'Large-scale storage & conversions', 'Available new 1-trip or used', 'Sale & hire available'],
  },
]
</script>

<style scoped>
.homepage {
  color:#183b2b;
}

.home-skip {
  position:fixed;
  left:16px;
  top:-80px;
  z-index:100;
  background:white;
  padding:12px 20px;
  color:#183b2b;
}

.home-skip:focus {
  top:12px;
}

.home-assurances {
  border-bottom:1px solid #e0e5df;
  background:#f6f7f3;
}

.assurance-grid {
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));
  padding-top:28px;
  padding-bottom:28px;
  gap:25px;
}

.assurance-grid>div {
  display:flex;
  gap:13px;
  align-items:start;
}

.assurance-grid>div>span {
  font-size:10px;
  color:#8a7450;
  padding-top:3px;
}

.assurance-grid p {
  font-size:12px;
  color:#687369;
  line-height:1.7;
}

.assurance-grid strong {
  display:block;
  font-size:13px;
  font-weight:600;
  color:#183b2b;
  margin-bottom:3px;
}

.home-label {
  font-size:11px;
  font-weight:600;
  letter-spacing:.14em;
  text-transform:uppercase;
  color:#687369;
  margin-bottom:12px;
}

.home-range {
  background:#f1f3ee;
}

.range-heading {
  display:flex;
  justify-content:space-between;
  align-items:end;
  gap:24px;
  margin-bottom:36px;
}

.range-heading h2,.home-enquiry h2 {
  font-size:clamp(28px,3vw,38px);
  font-weight:600;
  letter-spacing:-.035em;
}

.range-heading>a {
  font-size:13px;
  font-weight:600;
  border-bottom:1px solid #9aa89d;
  padding:12px 0;
}

.range-heading>a span {
  margin-left:20px;
}

.range-grid {
  display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr));
  gap:24px;
}

.range-card {
  background:white;
  border:1px solid #dce2da;
  border-radius:3px;
  overflow:hidden;
  transition:border-color .2s;
}

.range-card:hover {
  border-color:#607968;
}

.range-card img {
  width:100%;
  height:230px;
  object-fit:cover;
}

.range-content {
  padding:26px;
}

.range-content .home-label {
  font-size:10px;
  margin-bottom:8px;
}

.range-content h3 {
  font-size:26px;
  font-weight:600;
  letter-spacing:-.03em;
}

.range-dimensions {
  font-size:14px;
  margin-top:20px;
}

.range-dimensions span {
  display:block;
  font-size:10px;
  color:#738074;
  margin-top:4px;
}

.range-use {
  font-size:13px;
  color:#647168;
  margin-top:18px;
}

.range-link {
  display:flex;
  justify-content:space-between;
  border-top:1px solid #e0e5df;
  padding-top:18px;
  margin-top:24px;
  font-size:13px;
  font-weight:600;
}

.home-enquiry {
  background:#153e2c;
  color:white;
  padding:60px 0;
}

.home-enquiry>.container-custom {
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:32px;
}

.home-enquiry .home-label {
  color:#dfc27b;
}

.home-enquiry h2 {
  margin-bottom:16px;
}

.home-enquiry h2+p {
  font-size:15px;
  line-height:1.8;
  color:#cbd8cf;
}

.enquiry-button {
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:30px;
  flex-shrink:0;
  background:#dfc27b;
  color:#183b2b;
  padding:17px 22px;
  border-radius:3px;
  font-size:14px;
  font-weight:600;
}

.enquiry-button:hover {
  background:#edcf88;
}

.homepage :deep(#contact) {
  scroll-margin-top:96px;
}

.homepage :deep(a:focus-visible),.homepage :deep(button:focus-visible) {
  outline:3px solid #b89642;
  outline-offset:4px;
}

.homepage :deep(header) {
  background:#153e2c;
  box-shadow:none;
  border-bottom:1px solid #ffffff20;
}

.homepage :deep(header nav>div:first-child) {
  height:80px;
}

.homepage :deep(header .bg-amber-500) {
  background:#dfc27b;
  color:#183b2b;
}

.homepage :deep(header .text-amber-200) {
  color:#dce5dc;
}

.homepage :deep(header a),.homepage :deep(header button) {
  font-size:13px;
}

.homepage :deep(#contact .btn-primary) {
  background:#183b2b;
  box-shadow:none;
  transform:none;
}

.homepage :deep(#contact .rounded-full) {
  border-radius:3px;
}

.homepage :deep(#contact .rounded-2xl) {
  border-radius:4px;
  box-shadow:none;
}

@media(max-width:1023px) {
  .assurance-grid {
    grid-template-columns:repeat(2,minmax(0,1fr));
  }
  .range-card img {
    height:180px;
  }
  .range-content {
    padding:20px;
  }
  .home-enquiry>.container-custom {
    align-items:start;
    flex-direction:column;
  }
}

@media(max-width:639px) {
  .assurance-grid {
    gap:22px 16px;
  }
  .assurance-grid>div {
    gap:8px;
  }
  .assurance-grid p {
    font-size:11px;
  }
  .assurance-grid strong {
    font-size:12px;
  }
  .range-heading {
    display:block;
  }
  .range-heading>a {
    display:inline-block;
    margin-top:16px;
  }
  .range-grid {
    grid-template-columns:1fr;
  }
  .range-card img {
    height:230px;
  }
  .home-enquiry {
    padding:44px 0;
  }
  .homepage :deep(header nav>div:first-child) {
    height:68px;
  }
}

.home-label { text-transform: none; letter-spacing: normal; }
</style>
