<template>
  <div class="storage-page refined-page">
    <Header />
    <main>
      <section class="storage-intro festive-host" aria-labelledby="storage-title">
        <FestiveSnow tone="light" />
        <div class="container-custom storage-intro-grid">
          <div class="storage-copy">
            <p class="storage-local">Westerby Road, Middlesbrough</p>
            <h1 id="storage-title">Self storage<br>in Teesside</h1>
            <p>Container storage for your belongings, business stock and equipment. Drive up to your unit to load and unload, with rentals from one month.</p>
            <div class="storage-actions"><a href="#enquire" class="storage-button">Check availability</a><a href="#units" class="storage-text-link">Compare unit sizes</a></div>
          </div>
          <aside class="storage-visit" aria-labelledby="visit-title">
            <h2 id="visit-title">Visiting the site</h2>
            <address>Roseberry Containers<br>Westerby Road<br>Middlesbrough, TS3 8TD</address>
            <dl><div><dt>Storage access</dt><dd>24 hours</dd></div><div><dt>Phone enquiries</dt><dd>24 hours</dd></div></dl>
            <a href="tel:07793251550" class="storage-visit-phone">07793 251550</a>
            <a href="#location" class="storage-text-link">View location and map <span aria-hidden="true">→</span></a>
          </aside>
        </div>
      </section>

      <section id="units" class="section-padding storage-units" aria-labelledby="units-title">
        <div class="container-custom">
          <div class="storage-heading"><h2 id="units-title">Choose a storage unit</h2><p>Not sure which size you need? Tell us what you plan to store and we can advise.</p></div>
          <div class="storage-unit-list">
            <article v-for="unit in units" :key="unit.size" class="storage-unit">
              <img :src="unit.image" :alt="`${unit.size} storage container`" loading="lazy">
              <div class="storage-unit-size"><h3>{{ unit.size }} unit</h3><p>{{ unit.dimensions }}</p><span>External dimensions</span></div>
              <p class="storage-unit-use">{{ unit.use }}</p>
              <a href="#enquire" class="storage-unit-link" :aria-label="`Ask about ${unit.size} storage availability`">Ask about {{ unit.size }} <span aria-hidden="true">→</span></a>
            </article>
          </div>
          <p class="storage-unit-note">Prices and availability are confirmed when you enquire.</p>
        </div>
      </section>

      <FreeGuideBanner />

      <section class="section-padding storage-facilities" aria-labelledby="facilities-title">
        <div class="container-custom storage-facilities-grid">
          <div><h2 id="facilities-title">Security and access</h2><p>CCTV operates 24 hours a day. Access to your unit is during the site hours shown above.</p></div>
          <div class="storage-facility-list"><div v-for="facility in facilities" :key="facility.title"><h3>{{ facility.title }}</h3><p>{{ facility.text }}</p></div></div>
        </div>
      </section>

      <section class="section-padding storage-start" aria-labelledby="start-title">
        <div class="container-custom"><div class="storage-heading"><h2 id="start-title">Renting a unit</h2></div><ol><li v-for="step in steps" :key="step.title"><h3>{{ step.title }}</h3><p>{{ step.text }}</p></li></ol></div>
      </section>

      <section id="location" class="section-padding storage-location" aria-labelledby="location-title">
        <div class="container-custom storage-location-grid">
          <div><h2 id="location-title">Find us in Middlesbrough</h2><p>Westerby Road, Middlesbrough, TS3 8TD.</p><p>Call to check availability or arrange a visit.</p><a href="tel:07793251550" class="storage-text-link">Call 07793 251550</a><a href="https://maps.google.com/maps?q=Westerby+Road,+Middlesbrough,+TS3+8TD" target="_blank" rel="noopener noreferrer" class="storage-map-link">Open in Google Maps <span aria-hidden="true">↗</span></a></div>
          <iframe title="Map showing Westerby Road in Middlesbrough" src="https://maps.google.com/maps?q=Westerby+Road,+Middlesbrough,+TS3+8TD&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
        </div>
      </section>

      <ContainerSalesFaq class="storage-faq" :faqs="storageFaqs" title="Self storage questions" />

      <section id="enquire" class="section-padding storage-enquiry">
        <div class="container-custom"><div><h2>Check storage availability</h2><p>Tell us what you need to store, your preferred unit size and when you would like to start. We’ll confirm availability and the rental price.</p></div><div class="storage-enquiry-actions"><NuxtLink to="/contact" class="storage-button">Send a storage enquiry</NuxtLink><a href="tel:07793251550" class="storage-phone">Call 07793 251550</a></div></div>
      </section>
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
const units = [
  { size: '10ft', image: '/container-10ft.jpg', dimensions: "10′ × 8′ × 8′6″", use: 'Boxes, personal belongings and smaller amounts of business stock.' },
  { size: '20ft', image: '/container-20ft.jpg', dimensions: "20′ × 8′ × 8′6″", use: 'Furniture during a move, business stock and equipment.' },
  { size: '40ft', image: '/container-40ft.jpg', dimensions: "40′ × 8′ × 8′6″", use: 'Larger household moves, commercial stock and archive storage.' },
]
const storageFaqs = [
  { question: 'What sizes of storage units do you offer?', answer: 'We offer 10ft, 20ft and 40ft container storage units at our Teesside facility for personal and business use.' },
  { question: 'Is the self storage site secure?', answer: 'The site has 24-hour CCTV monitoring. Containers are fitted with lock boxes, and you supply your own padlock and keep the key.' },
  { question: 'How long are rental periods?', answer: 'The minimum rental period is one month. Rentals continue month by month, with no long-term contract. Contact us to discuss your dates.' },
  { question: 'Where is your self storage facility?', answer: 'The site is on Westerby Road, Middlesbrough, TS3 8TD. Storage access is available 24 hours a day. Call us to check availability or arrange your first visit.' },
  { question: 'Do I need to provide my own lock?', answer: 'Yes. Bring your own padlock for the container lock box. You keep the key.' },
]
const facilities = [
  { title: '24-hour CCTV', text: 'Cameras monitor the storage site around the clock.' },
  { title: 'Your own padlock', text: 'Each container has a lock box. You supply the padlock and keep the key.' },
  { title: 'Drive-up access', text: 'Load and unload directly from your vehicle at ground level.' },
  { title: 'Wind and watertight', text: 'Enclosed container storage for your belongings, stock and equipment.' },
]
const steps = [
  { title: 'Check availability', text: 'Tell us what you need to store and when you want to move in. We will confirm available sizes and prices.' },
  { title: 'Agree your rental', text: 'Choose your unit and agree a start date. The minimum rental period is one month.' },
  { title: 'Move into your unit', text: 'Bring your belongings and a padlock. Drive up to your container to unload.' },
]

useHead({
  title: 'Self Storage Teesside | Roseberry Containers',
  meta: [
    { name: 'description', content: 'Secure self storage in Teesside at Roseberry Containers. 24/7 CCTV monitored, flexible rental periods, 10ft, 20ft and 40ft units available. Call today to check availability.' },
    { property: 'og:title', content: 'Self Storage Teesside | Roseberry Containers' },
    { property: 'og:description', content: 'Secure self storage in Teesside. 24/7 CCTV monitored, flexible rentals, drive-up access. 10ft, 20ft and 40ft units available.' },
    { property: 'og:url', content: 'https://www.roseberrycontainers.com/self-storage' },
    { property: 'og:image', content: 'https://www.roseberrycontainers.com/logo.jpg' },
    { property: 'og:type', content: 'website' },
    { property: 'og:locale', content: 'en_GB' },
  ],
  link: [
    { rel: 'canonical', href: 'https://www.roseberrycontainers.com/self-storage' }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Self Storage Teesside',
        description: 'Secure container self storage in Middlesbrough, Teesside. 24/7 CCTV, flexible month-by-month rentals, drive-up access.',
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
        areaServed: { '@type': 'Place', name: 'Teesside, Middlesbrough' },
        url: 'https://www.roseberrycontainers.com/self-storage',
        serviceType: 'Self Storage',
      })
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: storageFaqs.map(faq => ({
          '@type': 'Question', name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        }))
      })
    }
  ]
})


</script>

<style scoped>
.storage-page { color: #173e2c; }
.storage-intro { background: #f0f3eb; }
.storage-intro-grid { display: grid; grid-template-columns: 1.3fr 1fr; gap: 100px; align-items: center; padding-block: 64px; }
.storage-local { color: #64735d; font-size: 13px; margin-bottom: 24px; }
.storage-copy h1 { font-size: clamp(40px, 5vw, 68px); line-height: 1.04; letter-spacing: -.045em; font-weight: 600; }
.storage-copy h1 + p { max-width: 550px; color: #52614d; font-size: 17px; line-height: 1.8; margin-top: 26px; }
.storage-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 28px; margin-top: 30px; }
.storage-button { display: inline-flex; align-items: center; justify-content: center; min-height: 50px; padding: 14px 24px; border-radius: 5px; background: #dec17b; color: #173e2c; font-size: 14px; font-weight: 600; transition: background-color 180ms ease, box-shadow 180ms ease; }
.storage-button:hover { background: #edcf88; box-shadow: 0 4px 12px rgb(0 0 0 / 8%); }
.storage-text-link { display: inline-flex; align-items: center; gap: 16px; font-size: 14px; font-weight: 600; padding-block: 12px; text-decoration: underline; text-underline-offset: 5px; }
.storage-visit { border-left: 1px solid #becdb3; padding-left: 48px; }
.storage-visit h2 { font-size: 22px; font-weight: 600; margin-bottom: 22px; }
.storage-visit address { font-style: normal; font-size: 15px; line-height: 1.8; }
.storage-visit dl { margin-block: 24px; font-size: 14px; }
.storage-visit dl > div { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px 18px; border-top: 1px solid #d4decc; padding-block: 12px; }
.storage-visit dt { color: #5b6853; }
.storage-visit-phone { display: block; font-size: 24px; font-weight: 600; letter-spacing: -.02em; }
.storage-visit .storage-text-link { font-size: 13px; margin-top: 10px; }
.storage-page section[id] { scroll-margin-top: 88px; }
.storage-page .section-padding h2 { font-size: clamp(28px, 3vw, 36px); font-weight: 600; line-height: 1.2; letter-spacing: -.035em; }
.storage-heading { margin-bottom: 32px; }
.storage-heading p { margin-top: 18px; color: #5b6853; font-size: 16px; line-height: 1.8; }
.storage-unit { display: grid; grid-template-columns: 180px 1fr 1.3fr auto; gap: 32px; align-items: center; padding-block: 28px; border-top: 1px solid #d9e2d2; }
.storage-unit:last-child { border-bottom: 1px solid #d9e2d2; }
.storage-unit img { width: 100%; height: 140px; object-fit: contain; }
.storage-unit h3 { font-size: 28px; font-weight: 600; letter-spacing: -.03em; margin-bottom: 12px; }
.storage-unit-size p { font-size: 14px; }
.storage-unit-size > span { display: block; font-size: 11px; color: #64735d; margin-top: 6px; }
.storage-unit-use { color: #52614d; font-size: 15px; line-height: 1.8; max-width: 330px; }
.storage-unit-link { display: flex; align-items: center; gap: 20px; padding-block: 14px; font-size: 13px; font-weight: 600; }
.storage-unit-link span { transition: transform 180ms ease; }
.storage-unit-link:hover span { transform: translateX(3px); }
.storage-unit-note { margin-top: 24px; color: #64735d; font-size: 13px; }
.storage-facilities { background: #123725; color: white; }
.storage-facilities-grid { display: grid; grid-template-columns: 1fr 1.3fr; gap: 80px; }
.storage-facilities h2 + p { font-size: 16px; line-height: 1.8; color: #d7e2da; margin-top: 24px; }
.storage-facility-list { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; }
.storage-facility-list > div { border-top: 1px solid #ffffff30; padding-top: 20px; }
.storage-facility-list h3 { font-size: 18px; font-weight: 600; margin-bottom: 12px; }
.storage-facility-list p { font-size: 14px; line-height: 1.8; color: #d7e2da; }
.storage-start ol { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px; counter-reset: step; }
.storage-start li { counter-increment: step; border-left: 1px solid #cdd8c5; padding-left: 20px; }
.storage-start li::before { content: '0' counter(step); display: block; font-size: 13px; color: #667959; margin-bottom: 16px; }
.storage-start h3 { font-size: 20px; font-weight: 600; margin-bottom: 14px; }
.storage-start p { font-size: 15px; line-height: 1.8; color: #5b6853; }
.storage-location { background: #f0f3eb; }
.storage-location-grid { display: grid; grid-template-columns: 1fr 1.4fr; gap: 64px; align-items: center; }
.storage-location p { color: #52614d; font-size: 16px; line-height: 1.8; margin-top: 20px; }
.storage-map-link { display: block; font-size: 13px; padding-block: 12px; }
.storage-location iframe { display: block; width: 100%; height: 360px; border: 0; background: #e2e8dc; }
.storage-page :deep(.storage-faq .uppercase) { display: none; }
.storage-page :deep(.storage-faq .rounded-2xl) { border-radius: 6px; }
.storage-page :deep(.storage-faq details[open]) { background: #f6f8f2; }
.storage-page :deep(.storage-faq summary) { line-height: 1.7; color: #173e2c; }
.storage-enquiry { background: #123725; color: white; border-top: 3px solid #bd9c51; }
.storage-enquiry > div { display: flex; align-items: center; justify-content: space-between; gap: 56px; }
.storage-enquiry p { max-width: 600px; font-size: 16px; color: #d7e2da; line-height: 1.8; margin-top: 24px; }
.storage-enquiry-actions { display: flex; flex-direction: column; gap: 12px; text-align: center; flex-shrink: 0; }
.storage-phone { padding-block: 12px; font-size: 14px; color: #e1e9e3; }
.storage-page :deep(a:focus-visible), .storage-page :deep(button:focus-visible), .storage-page :deep(summary:focus-visible) { outline: 3px solid #b79541; outline-offset: 4px; }
@media (prefers-reduced-motion: no-preference) { .storage-copy { animation: site-copy-enter 500ms cubic-bezier(.22,.61,.36,1) both; } }
@media (max-width: 1023px) {
  .storage-intro-grid { gap: 48px; }
  .storage-visit { padding-left: 28px; }
  .storage-unit { grid-template-columns: 130px 1fr 1fr; gap: 24px; }
  .storage-unit-link { grid-column: 2 / -1; padding-top: 0; }
  .storage-facilities-grid { gap: 40px; }
  .storage-location-grid { gap: 32px; }
  .storage-enquiry > div { flex-direction: column; align-items: start; gap: 28px; }
}
@media (max-width: 767px) {
  .storage-intro-grid, .storage-facilities-grid, .storage-location-grid { grid-template-columns: 1fr; }
  .storage-intro-grid { padding-block: 40px; gap: 36px; }
  .storage-copy h1 + p { font-size: 16px; }
  .storage-visit { border-left: 0; border-top: 1px solid #becdb3; padding: 28px 0 0; }
  .storage-page :deep(.section-padding) { padding-block: 48px; }
  .storage-unit { grid-template-columns: 110px 1fr; gap: 20px; }
  .storage-unit img { height: 120px; }
  .storage-unit-use, .storage-unit-link { grid-column: 1 / -1; max-width: none; }
  .storage-unit-link { padding-bottom: 0; }
  .storage-unit h3 { font-size: 25px; }
  .storage-start ol { grid-template-columns: 1fr; gap: 28px; }
  .storage-location iframe { height: 300px; }
  .storage-enquiry-actions { width: 100%; }
}
@media (max-width: 374px) { .storage-facility-list { grid-template-columns: 1fr; } }
</style>
