<template>
  <div class="conversions-page refined-page">
    <Header />
    <main>
      <section class="conversion-hero festive-host" aria-labelledby="conversion-title">
        <FestiveSnow tone="light" />
        <div class="container-custom conversion-hero-grid">
          <div class="conversion-copy">
            <p class="conversion-intro">Built at our Teesside yard</p>
            <h1 id="conversion-title">Shipping container conversions</h1>
            <p>Offices, shops and catering units made from shipping containers. Choose a full conversion or have us carry out the structural work for you to finish.</p>
            <div class="conversion-actions">
              <a href="#enquire" class="conversion-button">Discuss a conversion</a>
              <a href="tel:07793251550" class="conversion-phone">Call 07793 251550</a>
            </div>
            <a href="#projects" class="conversion-examples-link">View conversion examples</a>
          </div>
        </div>
      </section>

      <section id="projects" class="section-padding conversion-projects" aria-labelledby="projects-title">
        <div class="container-custom">
          <div class="conversion-section-heading"><h2 id="projects-title">Container conversion examples</h2><p>The layout, openings and fittings are agreed for each project.</p></div>
          <div class="conversion-project-grid">
            <article v-for="project in projects" :key="project.title" class="conversion-project">
              <div class="conversion-project-photo"><img :src="project.image" :alt="project.alt" loading="lazy"></div>
              <div class="conversion-project-content">
                <h3>{{ project.title }}</h3>
                <p>{{ project.description }}</p>
                <ul><li v-for="feature in conversionTypes[project.featureIndex].features" :key="feature">{{ feature }}</li></ul>
                <a href="#enquire" :aria-label="`Enquire about ${project.title.toLowerCase()}`">Enquire about this conversion <span aria-hidden="true">→</span></a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section class="section-padding conversion-options" aria-labelledby="options-title">
        <div class="container-custom">
          <div class="conversion-section-heading"><h2 id="options-title">Full or partial conversion</h2><p>Choose how much of the work you want us to carry out.</p></div>
          <div class="conversion-option-grid">
            <article class="conversion-option conversion-option-full">
              <h3>Full conversion</h3><p>We complete the structural alterations and fit-out to the specification agreed with you.</p>
              <ul><li v-for="item in fullConversion" :key="item">{{ item }}</li></ul>
              <a href="#enquire">Ask about a full conversion <span aria-hidden="true">→</span></a>
            </article>
            <article class="conversion-option">
              <h3>Partial conversion</h3><p>We carry out the structural work and fit windows and doors. You finish the interior.</p>
              <ul><li v-for="item in partialConversion" :key="item">{{ item }}</li></ul>
              <a href="#enquire">Ask about a partial conversion <span aria-hidden="true">→</span></a>
            </article>
          </div>
        </div>
      </section>

      <section class="section-padding conversion-process" aria-labelledby="process-title">
        <div class="container-custom">
          <div class="conversion-section-heading"><h2 id="process-title">From specification to delivery</h2></div>
          <ol><li v-for="step in steps" :key="step.title"><h3>{{ step.title }}</h3><p>{{ step.text }}</p></li></ol>
        </div>
      </section>

      <ContainerSalesFaq class="conversion-faq" :faqs="conversionFaqs" title="Container conversion questions" />

      <section id="enquire" class="section-padding conversion-enquiry">
        <div class="container-custom">
          <div><h2>Get a conversion quote</h2><p>Tell us what you plan to use the container for, where it will go and the work you need. Include your preferred size, budget and timeframe if you know them.</p></div>
          <div class="conversion-enquiry-actions"><NuxtLink to="/contact" class="conversion-button">Send a project enquiry</NuxtLink><a href="tel:07793251550" class="conversion-phone">Call 07793 251550</a></div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { DEPOT_COUNT } from '~/utils/depots'

const conversionFaqs = [
  { question: 'What types of container conversions do you offer?', answer: 'We offer full and partial conversions including garden offices, home gyms, business premises, catering units, food stalls and commercial builds.' },
  { question: 'Can I customise my container conversion?', answer: 'Yes. We work with you to specify insulation, cladding, windows, doors, electrics and any additional features you need.' },
  { question: 'How long does a container conversion take?', answer: 'Lead times depend on the work involved. Contact us on 07793 251550 to discuss your project and delivery date.' },
  { question: 'Do you deliver the converted container?', answer: `Yes. We deliver converted containers across the UK, with ${DEPOT_COUNT} depot locations. We discuss site access and placement with you before delivery.` },
]
const projects = [
  { featureIndex: 1, title: 'Shops and business premises', image: '/container-conversion-full.jpg', alt: 'Container converted into business premises with a shop front', description: 'Containers fitted out for retail, workshops and studios, with the layout agreed around your business.' },
  { featureIndex: 0, title: 'Garden offices', image: '/container-conversion-basic.jpg', alt: 'Container conversion with windows and doors', description: 'A separate workspace with insulation, windows, doors and electrical installation.' },
  { featureIndex: 2, title: 'Catering units', image: '/container-food-stall.jpg', alt: 'Shipping container catering unit', description: 'Food stalls and catering units with serving hatches, counters and ventilation.' },
]
const steps = [
  { title: 'Discuss the project', text: 'Tell us what the container will be used for, your budget and where it will go.' },
  { title: 'Agree the work', text: 'We set out the specification and quote for the structural work and finishing.' },
  { title: 'Build at our Teesside yard', text: 'Our team carries out the agreed alterations, fittings and interior work.' },
  { title: 'Arrange delivery', text: 'We confirm access and arrange delivery and placement at your site.' },
]

useHead({
  title: 'Container Conversions | Roseberry Containers',
  meta: [
    { name: 'description', content: 'Bespoke shipping container conversions including home offices, business premises, food stalls and more. Full and partial conversions available from Roseberry Containers.' },
    { property: 'og:title', content: 'Container Conversions | Roseberry Containers' },
    { property: 'og:description', content: 'Shipping container conversions for offices, shops, catering units and more. Full and partial conversions with UK-wide delivery.' },
    { property: 'og:url', content: 'https://www.roseberrycontainers.com/container-conversions' },
    { property: 'og:image', content: 'https://www.roseberrycontainers.com/logo.jpg' },
    { property: 'og:type', content: 'website' },
    { property: 'og:locale', content: 'en_GB' },
  ],
  link: [
    { rel: 'canonical', href: 'https://www.roseberrycontainers.com/container-conversions' }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Shipping Container Conversions',
        description: 'Bespoke shipping container conversions into offices, shops, catering units, gyms and more. Full and partial conversions with UK-wide delivery.',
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
        url: 'https://www.roseberrycontainers.com/container-conversions',
        serviceType: 'Container Conversion',
      })
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: conversionFaqs.map(faq => ({
          '@type': 'Question', name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        }))
      })
    }
  ]
})

const conversionTypes = [
  {
    features: ['Insulation and cladding', 'Windows and door fitted', 'Electrical installation', 'Ideal for garden placement'],
  },
  {
    features: ['Commercial specification', 'Single or multi-container', 'Shop fronts and signage-ready', 'Stackable for extra floors'],
  },
  {
    features: ['Serving hatch and counter', 'Ventilation and extraction', 'Stainless steel interior options', 'Gas and electric installation'],
  },
]

const fullConversion = [
  'Structural modifications and openings',
  'Windows and doors supplied and fitted',
  'Insulation and internal lining',
  'Electrical first and second fix',
  'Plumbing where required',
  'Finished interior to your specification',
  'External cladding and paintwork',
]

const partialConversion = [
  'Structural modifications and cut-outs',
  'Windows and doors supplied and fitted',
  'Weatherproof and structurally sound',
  'Ready for your own interior fit-out',
  'Interior finishing carried out by you',
  'We advise on best practice for finishing',
]
</script>

<style scoped>
.conversions-page { color: #173e2c; }
.conversion-hero, .conversion-enquiry { background: #123725; color: white; }
.conversion-hero-grid { display: grid; grid-template-columns: 1fr 1.15fr; align-items: center; gap: 64px; padding-block: 64px; }
.conversion-intro { display: flex; gap: 12px; align-items: center; color: #dec17b; font-size: 12px; margin-bottom: 24px; }
.conversion-intro::before { content: ''; width: 24px; height: 2px; background: #dec17b; flex-shrink: 0; }
.conversion-copy h1 { font-size: clamp(36px, 4.4vw, 60px); line-height: 1.08; font-weight: 600; letter-spacing: -.04em; }
.conversion-copy h1 + p { font-size: 17px; line-height: 1.8; color: #d7e2da; margin-top: 24px; }
.conversion-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 24px; margin-top: 30px; }
.conversion-button { display: inline-flex; align-items: center; justify-content: center; min-height: 50px; padding: 14px 24px; background: #dec17b; color: #173e2c; border-radius: 5px; font-size: 14px; font-weight: 600; transition: background-color 180ms ease, box-shadow 180ms ease, transform 180ms ease; }
.conversion-button:hover { background: #edcf88; box-shadow: 0 4px 12px rgb(0 0 0 / 12%); }
.conversion-button:active { transform: translateY(1px); }
.conversion-phone { color: #e1e9e3; font-size: 14px; padding-block: 12px; }
.conversion-phone:hover { text-decoration: underline; text-underline-offset: 4px; }
.conversion-examples-link { display: inline-block; font-size: 13px; color: #d7e2da; padding-block: 12px; margin-top: 16px; text-decoration: underline; text-underline-offset: 5px; }
.conversion-photo { border: 1px solid rgb(255 255 255 / 17%); border-radius: 8px; overflow: hidden; box-shadow: 0 16px 40px rgb(0 0 0 / 15%); margin: 0; min-width: 0; }
.conversion-photo img { width: 100%; height: 430px; object-fit: cover; }
.conversion-photo figcaption { background: #1b4531; padding: 17px 22px; font-size: 12px; color: #d7e2da; line-height: 1.6; }
.conversions-page section[id] { scroll-margin-top: 88px; }
.conversion-section-heading { margin-bottom: 36px; }
.conversions-page h2 { font-size: clamp(28px, 3vw, 36px); font-weight: 600; line-height: 1.2; letter-spacing: -.035em; }
.conversion-section-heading p { margin-top: 18px; color: #5b685f; font-size: 16px; line-height: 1.8; }
.conversion-project-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 26px; }
.conversion-project { display: flex; flex-direction: column; border: 1px solid #dce4d9; border-radius: 9px; overflow: hidden; box-shadow: 0 6px 22px rgb(20 49 33 / 6%); transition: border-color 200ms ease, box-shadow 200ms ease; }
.conversion-project-photo { overflow: hidden; }
.conversion-project img { width: 100%; height: 230px; object-fit: cover; }
.conversion-project-content { display: flex; flex-direction: column; flex: 1; padding: 26px; }
.conversions-page h3 { font-size: 23px; line-height: 1.3; font-weight: 600; letter-spacing: -.025em; }
.conversion-project p { font-size: 14px; line-height: 1.8; color: #5b685f; margin-top: 16px; }
.conversion-project ul { padding-left: 17px; list-style: disc; margin: 20px 0 24px; color: #5b685f; font-size: 13px; line-height: 1.8; flex: 1; }
.conversion-project li + li { margin-top: 8px; }
.conversion-project a, .conversion-option a { display: flex; align-items: center; justify-content: space-between; gap: 16px; font-size: 13px; font-weight: 600; padding-top: 18px; border-top: 1px solid #dce4d9; min-height: 44px; }
.conversion-project a span, .conversion-option a span { transition: transform 180ms ease; }
.conversion-project a:hover span, .conversion-option a:hover span { transform: translateX(3px); }
.conversion-options { background: #f3f5f0; }
.conversion-option-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; }
.conversion-option { display: flex; flex-direction: column; padding: 36px; background: white; border: 1px solid #dce4d9; border-radius: 8px; }
.conversion-option p { font-size: 15px; line-height: 1.8; color: #5b685f; margin-top: 18px; max-width: 460px; }
.conversion-option ul { margin: 24px 0 28px; flex: 1; }
.conversion-option li { font-size: 14px; line-height: 1.7; padding: 11px 0; border-bottom: 1px solid #e5e9e1; }
.conversion-option a { border: 0; }
.conversion-option-full { background: #173e2c; color: white; border-color: #173e2c; }
.conversion-option-full p { color: #d7e2da; }
.conversion-option-full li { color: #d7e2da; border-color: rgb(255 255 255 / 15%); }
.conversion-option-full a { color: #dec17b; }
.conversion-process ol { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 28px; counter-reset: step; }
.conversion-process li { counter-increment: step; padding-left: 20px; border-left: 1px solid #cdd8c5; }
.conversion-process li::before { content: '0' counter(step); display: block; color: #667959; font-size: 13px; margin-bottom: 16px; }
.conversion-process h3 { font-size: 18px; }
.conversion-process p { color: #5b685f; font-size: 14px; line-height: 1.8; margin-top: 16px; }
.conversions-page :deep(.conversion-faq) { background: #f3f5f0; }
.conversions-page :deep(.conversion-faq .uppercase) { display: none; }
.conversions-page :deep(.conversion-faq .rounded-2xl) { border-radius: 8px; }
.conversions-page :deep(.conversion-faq summary) { color: #173e2c; line-height: 1.7; }
.conversions-page :deep(.conversion-faq details[open]) { background: #f6f8f2; }
.conversion-enquiry { border-top: 3px solid #bd9c51; }
.conversion-enquiry > div { display: flex; justify-content: space-between; align-items: center; gap: 56px; }
.conversion-enquiry p { max-width: 620px; color: #d7e2da; font-size: 16px; line-height: 1.8; margin-top: 24px; }
.conversion-enquiry-actions { display: flex; flex-direction: column; gap: 12px; text-align: center; flex-shrink: 0; }
.conversions-page :deep(a:focus-visible), .conversions-page :deep(button:focus-visible), .conversions-page :deep(summary:focus-visible) { outline: 3px solid #b79541; outline-offset: 4px; }
@media (prefers-reduced-motion: no-preference) {
  .conversion-copy { animation: site-copy-enter 500ms cubic-bezier(.22,.61,.36,1) both; }
  .conversion-photo { animation: site-photo-enter 650ms cubic-bezier(.22,.61,.36,1) both; }
}
@media (hover: hover) and (pointer: fine) {
  .conversion-project:hover { border-color: #b4c4aa; box-shadow: 0 10px 28px rgb(20 49 33 / 10%); }
}
@media (max-width: 1023px) {
  .conversion-hero-grid { gap: 32px; }
  .conversion-photo img { height: 380px; }
  .conversion-project-grid { gap: 20px; }
  .conversion-project-content { padding: 22px; }
  .conversion-project h3 { font-size: 20px; }
  .conversion-process ol { grid-template-columns: 1fr 1fr; gap: 32px; }
  .conversion-enquiry > div { flex-direction: column; align-items: start; gap: 28px; }
}
@media (max-width: 767px) {
  .conversion-hero-grid { grid-template-columns: 1fr; padding-top: 40px; padding-bottom: 32px; }
  .conversion-copy h1 + p { font-size: 16px; }
  .conversion-photo img { height: 290px; }
  .conversion-photo figcaption { padding: 15px 18px; }
  .conversions-page :deep(.section-padding) { padding-block: 48px; }
  .conversion-project-grid, .conversion-option-grid { grid-template-columns: 1fr; }
  .conversion-project img { height: 250px; }
  .conversion-project-content, .conversion-option { padding: 26px; }
  .conversion-enquiry-actions { width: 100%; }
}
@media (max-width: 479px) { .conversion-process ol { grid-template-columns: 1fr; } }
@media (max-width: 374px) { .conversion-actions { flex-direction: column; align-items: stretch; text-align: center; gap: 4px; } }
</style>
