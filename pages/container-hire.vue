<template>
  <div class="hire-page refined-page">
    <Header />
    <main>
      <section class="hire-hero festive-host" aria-labelledby="hire-title">
        <FestiveSnow />
        <div class="container-custom hire-hero-grid">
          <div>
            <p class="hire-intro">Short and long-term hire across the UK</p>
            <h1 id="hire-title">Shipping container hire</h1>
            <p class="hire-description">Hire a 10ft, 20ft or 40ft container for your site, business or home. We arrange delivery to your location and collection when the hire ends.</p>
            <p class="hire-hero-prices"><span>20ft from <strong>£1 a day</strong></span><span>40ft from <strong>£1.50 a day</strong></span></p>
            <div class="hire-actions">
              <a href="#enquire" class="hire-button">Get a hire quote</a>
              <a href="tel:07793251550" class="hire-call">Call 07793 251550</a>
            </div>
            <a href="#hire-sizes" class="hire-size-link">View container sizes</a>
          </div>
        </div>
      </section>

      <section class="hire-details" aria-label="Hire service details">
        <div class="container-custom hire-details-grid">
          <div><h2>Delivery and collection</h2><p>We arrange transport to and from your site.</p></div>
          <div><h2>Weekly or monthly hire</h2><p>Discuss the hire period you need with our team.</p></div>
          <div><h2>Lockable storage</h2><p>Wind and watertight containers with locking bars.</p></div>
        </div>
      </section>

      <section id="hire-sizes" class="section-padding hire-stock" aria-labelledby="sizes-title">
        <div class="container-custom">
          <div class="hire-section-heading">
            <h2 id="sizes-title">Container sizes for hire</h2>
            <p>Choose a size to suit your storage needs and the space on your site.</p>
          </div>
          <div class="hire-card-grid">
            <article v-for="container in containers" :key="container.size" class="hire-card">
              <img :src="container.image" :alt="`${container.size} hire container`" loading="lazy">
              <div class="hire-card-content">
                <h3>{{ container.size }} container</h3>
                <p v-if="container.price" class="hire-price">{{ container.price }}</p>
                <p class="hire-dimensions">{{ container.dimensions }}<span>Approximate external dimensions (L × W × H)</span></p>
                <p class="hire-card-description">{{ container.description }}</p>
                <a href="#enquire" class="hire-card-link" :aria-label="`Get a ${container.size} hire quote`">Ask about {{ container.size }} hire</a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section class="section-padding hire-process" aria-labelledby="process-title">
        <div class="container-custom">
          <div class="hire-section-heading"><h2 id="process-title">How container hire works</h2></div>
          <ol class="hire-process-grid">
            <li v-for="step in hireSteps" :key="step.title">
              <h3>{{ step.title }}</h3><p>{{ step.description }}</p>
            </li>
          </ol>
        </div>
      </section>

      <section class="section-padding hire-uses" aria-labelledby="uses-title">
        <div class="container-custom hire-uses-grid">
          <div><h2 id="uses-title">On-site storage</h2><p>We hire containers to businesses, public organisations and private customers.</p></div>
          <ul><li v-for="use in useCases" :key="use">{{ use }}</li></ul>
        </div>
      </section>

      <ContainerSalesFaq class="hire-faq" :faqs="hireFaqs" title="Container hire questions" />

      <section id="enquire" class="section-padding hire-enquiry">
        <div class="container-custom hire-enquiry-grid">
          <div>
            <h2>Get a container hire quote</h2>
            <p>Call or send an enquiry with these details:</p>
            <ul><li>The container size you need</li><li>Your delivery postcode and site access</li><li>Your preferred start date and hire period</li></ul>
          </div>
          <div class="hire-enquiry-actions">
            <NuxtLink to="/contact" class="hire-button">Send a hire enquiry</NuxtLink>
            <a href="tel:07793251550" class="hire-call">Call 07793 251550</a>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { DEPOT_COUNT, depotNamesList } from '~/utils/depots'

const hireFaqs = [
  { question: 'What sizes of containers can I hire?', answer: 'We offer 10ft, 20ft and 40ft shipping containers for hire, suitable for construction sites, events, businesses, farms and more.' },
  { question: 'How long can I hire a container for?', answer: 'We offer both short-term and long-term container hire with flexible periods to suit your project. Contact us to discuss your requirements.' },
  { question: 'Where do you deliver hired containers?', answer: `We deliver hired containers across the UK from our ${DEPOT_COUNT} depots including ${depotNamesList()}.` },
  { question: 'How quickly can a container be delivered?', answer: 'We respond the same day and aim to deliver as quickly as possible. Contact us on 07793 251550 for lead times in your area.' },
]

const containers = [
  { size: '10ft', image: '/container-10ft.jpg', dimensions: '3.0 × 2.4 × 2.6m', description: 'For tools, garden equipment and storage on smaller sites.' },
  { size: '20ft', image: '/container-20ft.jpg', dimensions: '6.1 × 2.4 × 2.6m', price: 'From £1 a day', description: 'For construction materials, business stock and event equipment.' },
  { size: '40ft', image: '/container-40ft.jpg', dimensions: '12.2 × 2.4 × 2.6m', price: 'From £1.50 a day', description: 'For bulk storage, larger equipment and warehouse overflow.' },
]

const hireSteps = [
  { title: 'Request a quote', description: 'Tell us the container size, delivery postcode and how long you need it.' },
  { title: 'Arrange delivery', description: 'We discuss site access and agree a date for delivery and placement.' },
  { title: 'Use your container', description: 'Store your equipment or goods for the agreed hire period. Contact us if you need to extend it.' },
  { title: 'Arrange collection', description: 'When your hire ends, contact us to arrange collection from your site.' },
]

useHead({
  title: 'Container Hire | Roseberry Containers',
  meta: [
    { name: 'description', content: 'Shipping container hire delivered to your site. 20ft containers from £1 a day and 40ft from £1.50 a day, plus 10ft units, for short and long-term hire across the UK.' },
    { property: 'og:title', content: 'Container Hire | Roseberry Containers' },
    { property: 'og:description', content: 'Flexible shipping container hire delivered anywhere in the UK. 10ft, 20ft and 40ft for short and long-term hire. Same-day response.' },
    { property: 'og:url', content: 'https://www.roseberrycontainers.com/container-hire' },
    { property: 'og:image', content: 'https://www.roseberrycontainers.com/logo.jpg' },
    { property: 'og:type', content: 'website' },
    { property: 'og:locale', content: 'en_GB' },
  ],
  link: [
    { rel: 'canonical', href: 'https://www.roseberrycontainers.com/container-hire' }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Shipping Container Hire',
        description: 'Flexible short and long-term shipping container hire delivered across the UK. 10ft, 20ft and 40ft containers for construction, events, businesses and more.',
        provider: {
          '@type': 'LocalBusiness',
          name: 'Roseberry Containers',
          url: 'https://www.roseberrycontainers.com',
          telephone: '+447793251550',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Westerby Rd',
            addressLocality: 'Middlesbrough',
            addressRegion: 'Teesside',
            addressCountry: 'GB',
          },
        },
        areaServed: { '@type': 'Country', name: 'United Kingdom' },
        url: 'https://www.roseberrycontainers.com/container-hire',
        serviceType: 'Shipping Container Hire',
      })
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: hireFaqs.map(faq => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        }))
      })
    }
  ]
})

const useCases = [
  'Construction sites: tool and material storage',
  'Events: temporary storage and changing facilities',
  'Businesses: stock and equipment storage',
  'Farms and agricultural use',
  'House moves and renovations',
  'Schools and educational sites',
]
</script>

<style scoped>
.hire-page { color: #183b2b; }
.hire-hero, .hire-enquiry { background: #153e2c; color: white; }
.hire-hero-grid { display: grid; grid-template-columns: 1.05fr 1fr; gap: 64px; align-items: center; padding-top: 64px; padding-bottom: 64px; }
.hire-intro { font-size: 13px; color: #dfc27b; margin-bottom: 22px; }
.hire-hero h1 { font-size: clamp(36px, 4.5vw, 62px); font-weight: 600; letter-spacing: -.04em; line-height: 1.08; }
.hire-description { font-size: 17px; line-height: 1.8; color: #d7e2da; margin-top: 24px; }
.hire-actions { display: flex; flex-wrap: wrap; gap: 14px 24px; align-items: center; margin-top: 30px; }
.hire-button { display: inline-flex; align-items: center; justify-content: center; min-height: 50px; padding: 14px 24px; border-radius: 4px; background: #dfc27b; color: #183b2b; font-size: 14px; font-weight: 600; }
.hire-button:hover { background: #edcf88; }
.hire-call { padding: 12px 0; font-size: 14px; color: #e1e9e3; }
.hire-call:hover, .hire-size-link:hover { text-decoration: underline; text-underline-offset: 4px; }
.hire-size-link { display: inline-block; color: #d7e2da; font-size: 13px; padding: 12px 0; margin-top: 16px; text-decoration: underline; text-underline-offset: 5px; }
.hire-photo { margin: 0; min-width: 0; overflow: hidden; border-radius: 4px; }
.hire-photo img { width: 100%; height: 370px; object-fit: cover; }
.hire-photo figcaption { font-size: 12px; line-height: 1.7; padding: 16px 20px; background: #0e3021; color: #d7e2da; }
.hire-details { background: #f1f3ee; border-bottom: 1px solid #dce3da; }
.hire-details-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px; padding-top: 30px; padding-bottom: 30px; }
.hire-details h2 { font-size: 15px; font-weight: 600; margin-bottom: 8px; }
.hire-details p { font-size: 13px; line-height: 1.7; color: #5b685f; }
.hire-page section[id] { scroll-margin-top: 80px; }
.hire-section-heading { margin-bottom: 32px; }
.hire-page .section-padding h2 { font-size: clamp(28px, 3vw, 36px); letter-spacing: -.03em; font-weight: 600; line-height: 1.2; }
.hire-section-heading p { margin-top: 18px; color: #5b685f; font-size: 16px; line-height: 1.8; }
.hire-card-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
.hire-card { border: 1px solid #dce3da; border-radius: 4px; overflow: hidden; display: flex; flex-direction: column; }
.hire-card > img { width: 100%; height: 230px; object-fit: cover; }
.hire-card-content { padding: 26px; display: flex; flex-direction: column; flex: 1; }
.hire-card h3 { font-size: 26px; font-weight: 600; letter-spacing: -.03em; margin-bottom: 20px; }
.hire-card h3:has(+ .hire-price) { margin-bottom: 6px; }
.hire-price { font-size: 17px; font-weight: 600; color: #8a6a1f; margin-bottom: 18px; }
.hire-hero-prices { display: flex; flex-wrap: wrap; gap: 8px 28px; margin-top: 18px; font-size: 15px; color: #d7e2da; }
.hire-hero-prices strong { color: #dfc27b; font-weight: 600; }
.hire-dimensions { font-size: 15px; }
.hire-dimensions span { display: block; color: #687364; font-size: 11px; line-height: 1.6; margin-top: 5px; }
.hire-card-description { font-size: 14px; color: #5b685f; line-height: 1.8; margin: 20px 0 24px; flex: 1; }
.hire-card-link { display: block; padding: 15px 0 3px; border-top: 1px solid #dce3da; font-size: 14px; font-weight: 600; min-height: 44px; }
.hire-card-link:hover { text-decoration: underline; text-underline-offset: 4px; }
.hire-process { background: #f1f3ee; }
.hire-process-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 32px; list-style: decimal; padding-left: 20px; }
.hire-process-grid li { padding-left: 4px; }
.hire-process-grid li::marker { font-size: 14px; color: #687364; }
.hire-process h3 { font-size: 18px; font-weight: 600; margin-bottom: 14px; }
.hire-process p { color: #5b685f; font-size: 14px; line-height: 1.8; }
.hire-uses-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 80px; }
.hire-uses p { color: #5b685f; font-size: 16px; line-height: 1.8; margin-top: 20px; }
.hire-uses li { padding: 16px 0; border-bottom: 1px solid #dce3da; font-size: 15px; line-height: 1.7; }
.hire-uses li:first-child { padding-top: 0; }
.hire-page :deep(.hire-faq) { background: #f1f3ee; }
.hire-page :deep(.hire-faq .uppercase) { display: none; }
.hire-page :deep(.hire-faq .rounded-2xl) { border-radius: 4px; }
.hire-page :deep(.hire-faq summary) { color: #183b2b; line-height: 1.6; }
.hire-page :deep(.hire-faq .heading-lg) { font-size: clamp(28px, 3vw, 36px); font-weight: 600; letter-spacing: -.03em; }
.hire-enquiry-grid { display: flex; justify-content: space-between; align-items: center; gap: 40px; }
.hire-enquiry p { color: #d7e2da; margin-top: 22px; line-height: 1.8; }
.hire-enquiry ul { list-style: disc; padding-left: 20px; margin-top: 14px; color: #d7e2da; font-size: 14px; line-height: 2; }
.hire-enquiry-actions { display: flex; flex-direction: column; gap: 12px; text-align: center; flex-shrink: 0; }
.hire-page :deep(a:focus-visible), .hire-page :deep(button:focus-visible), .hire-page :deep(summary:focus-visible) { outline: 3px solid #b79541; outline-offset: 4px; }
@media (max-width: 1023px) {
  .hire-hero-grid { gap: 32px; }
  .hire-photo img { height: 340px; }
  .hire-card-content { padding: 22px; }
  .hire-card > img { height: 190px; }
  .hire-process-grid { grid-template-columns: 1fr 1fr; gap: 28px 40px; }
  .hire-uses-grid { gap: 40px; }
  .hire-enquiry-grid { flex-direction: column; align-items: start; }
}
@media (max-width: 767px) {
  .hire-hero-grid { grid-template-columns: 1fr; padding-top: 40px; padding-bottom: 32px; }
  .hire-description { font-size: 16px; }
  .hire-photo img { height: 270px; }
  .hire-details-grid { grid-template-columns: 1fr; gap: 18px; padding-block: 24px; }
  .hire-details-grid > div + div { padding-top: 18px; border-top: 1px solid #dce3da; }
  .hire-page :deep(.section-padding) { padding-block: 48px; }
  .hire-card-grid, .hire-uses-grid { grid-template-columns: 1fr; }
  .hire-card > img { height: 240px; }
  .hire-card-content { padding: 24px; }
  .hire-uses-grid { gap: 28px; }
  .hire-enquiry-actions { width: 100%; }
}
@media (max-width: 479px) {
  .hire-process-grid { grid-template-columns: 1fr; gap: 24px; }
  .hire-process h3 { margin-bottom: 8px; }
}
@media (max-width: 374px) {
  .hire-actions { flex-direction: column; align-items: stretch; gap: 4px; text-align: center; }
}
</style>
