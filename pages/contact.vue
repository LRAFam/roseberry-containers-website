<template>
  <div class="contact-page refined-page">
    <Header />
    <main>
      <section class="contact-intro">
        <div class="container-custom">
          <nav aria-label="Breadcrumb" class="contact-breadcrumb"><NuxtLink to="/">Home</NuxtLink><span aria-hidden="true">/</span><span>Contact</span></nav>
          <div class="intro-layout"><h1>Contact us</h1><p>Talk to us about buying or hiring a container, self storage or a conversion. Based in Teesside, delivering across the UK.</p></div>
          <a class="mobile-enquiry-link" href="#enquire">Send an enquiry <span aria-hidden="true">↓</span></a>
        </div>
      </section>
      <section class="contact-main" aria-label="Contact details and enquiry form">
        <div class="container-custom contact-layout">
          <div class="contact-details">
            <h2>Speak to the team</h2>
            <p class="opening-hours">Call us 24 hours a day</p>
            <p v-if="closure" class="festive-closure" :class="{ 'after-christmas': season !== 'christmas' }"><span aria-hidden="true">✦</span> {{ closure.text }}</p>
            <div class="contact-method"><h3>Call us</h3><a class="phone-primary" href="tel:07793251550">07793 251550</a><a class="phone-secondary" href="tel:07873082655">07873 082655</a></div>
            <div class="contact-method"><h3>Email</h3><a class="email-link" href="mailto:james@roseberrycontainers.com">james@roseberrycontainers.com</a></div>
            <a class="whatsapp-link" href="https://wa.me/447793251550" target="_blank" rel="noopener noreferrer">Message us on WhatsApp <span aria-hidden="true">↗</span></a>
            <div class="contact-socials"><a href="https://www.instagram.com/roseberrystorage/" target="_blank" rel="noopener noreferrer">Instagram</a><a href="https://www.facebook.com/profile.php?id=100090823632941" target="_blank" rel="noopener noreferrer">Facebook</a></div>
          </div>
          <div id="enquire" class="enquiry-panel"><h2>Send us a message</h2><p class="form-intro">Tell us what you need and we’ll get back to you.</p><ContactForm /></div>
        </div>
      </section>
      <section class="contact-location" aria-labelledby="location-heading">
        <div class="container-custom location-layout">
          <div class="location-copy"><h2 id="location-heading">Find us in Middlesbrough</h2><address>Roseberry Containers<br>Westerby Road<br>Middlesbrough, TS3 8TD</address><p>Phone enquiries: 24 hours a day</p><a href="https://www.google.com/maps/dir/?api=1&amp;destination=Westerby+Road,+Middlesbrough,+TS3+8TD" target="_blank" rel="noopener noreferrer" class="directions-link">Get directions <span aria-hidden="true">↗</span></a></div>
          <div class="location-map"><iframe title="Map showing Westerby Road in Middlesbrough" src="https://maps.google.com/maps?q=Westerby+Road,+Middlesbrough,+TS3+8TD&amp;output=embed" width="100%" height="100%" style="border:0" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
        </div>
      </section>
      <nav class="contact-services container-custom" aria-label="Our container services"><p>Explore our services</p><div><NuxtLink v-for="service in services" :key="service.href" :to="service.href">{{ service.title }}<span aria-hidden="true">→</span></NuxtLink></div></nav>
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
const { season, closure } = useSeason()
useHead({
  title: 'Contact Us | Roseberry Containers',
  meta: [
    { name: 'description', content: 'Contact Roseberry Containers in Teesside. Call 07793 251550, email james@roseberrycontainers.com or visit us at Westerby Rd, Middlesbrough. We serve the whole of the UK.' },
    { property: 'og:title', content: 'Contact Us | Roseberry Containers' },
    { property: 'og:description', content: 'Get in touch with Roseberry Containers. Call, email or visit us in Middlesbrough. Ask about container sales, hire, storage or conversions.' },
    { property: 'og:url', content: 'https://www.roseberrycontainers.com/contact' },
    { property: 'og:image', content: 'https://www.roseberrycontainers.com/logo.jpg' },
    { property: 'og:type', content: 'website' },
    { property: 'og:locale', content: 'en_GB' },
  ],
  link: [
    { rel: 'canonical', href: 'https://www.roseberrycontainers.com/contact' }
  ]
})

const services = [
  { href: '/container-sales', title: 'Container sales' },
  { href: '/container-hire', title: 'Container hire' },
  { href: '/self-storage', title: 'Self storage' },
  { href: '/container-conversions', title: 'Container conversions' },
]
</script>

<style scoped>
.contact-intro { background: #123725; color: white; padding: 28px 0 54px; }
.contact-breadcrumb { display: flex; align-items: center; gap: 12px; font-size: 12px; color: #c3d0c2; margin-bottom: 32px; }
.contact-breadcrumb a:hover { color: #dec17b; }
.intro-layout { display: grid; grid-template-columns: .85fr 1.15fr; gap: 64px; align-items: center; }
.intro-layout h1 { font-size: clamp(40px, 4.8vw, 62px); line-height: 1.1; letter-spacing: -.045em; font-weight: 700; }
.intro-layout p { max-width: 480px; font-size: 17px; line-height: 1.75; color: #d3ded1; }
.mobile-enquiry-link { display: none; }
.contact-main { padding: 64px 0 72px; background: #f8faf6; }
.contact-layout { display: grid; grid-template-columns: .85fr 1.15fr; gap: 64px; align-items: start; }
.contact-details { padding-top: 12px; }
.contact-page h2 { font-size: 28px; font-weight: 650; letter-spacing: -.03em; color: #173e2c; line-height: 1.2; }
.opening-hours { margin-top: 14px; color: #596852; font-size: 14px; }
.festive-closure { margin-top: 10px; padding: 10px 14px; background: #6b0d14; color: #f5e6c4; border-left: 3px solid #dfc27b; border-radius: 4px; font-size: 14px; }
.festive-closure.after-christmas { background: #153e2c; }
.festive-closure span { color: #dfc27b; }
.contact-method { margin-top: 30px; padding-top: 24px; border-top: 1px solid #d9e2d2; }
.contact-method h3 { color: #607059; font-size: 13px; margin-bottom: 10px; }
.contact-method a { display: block; width: fit-content; color: #173e2c; }
.phone-primary { font-size: clamp(26px, 3vw, 34px); font-weight: 650; letter-spacing: -.025em; }
.phone-secondary { padding: 8px 0; font-size: 18px; }
.email-link { font-size: 16px; padding: 5px 0; overflow-wrap: anywhere; }
.contact-method a:hover { text-decoration: underline; text-underline-offset: 5px; }
.whatsapp-link { display: flex; justify-content: space-between; align-items: center; width: fit-content; gap: 22px; min-height: 48px; padding: 12px 18px; border: 1px solid #b3c2a9; border-radius: 4px; margin-top: 28px; color: #173e2c; font-size: 14px; font-weight: 600; transition: background-color 180ms; }
.whatsapp-link:hover { background: #e9efe3; }
.contact-socials { display: flex; gap: 24px; margin-top: 15px; color: #5d6c56; font-size: 12px; }
.contact-socials a { display: inline-flex; align-items: center; min-height: 44px; text-decoration: underline; text-underline-offset: 4px; }
.enquiry-panel { min-width: 0; padding: 34px; background: white; border: 1px solid #dce4d7; border-radius: 8px; box-shadow: 0 8px 26px rgb(20 49 33 / 5%); scroll-margin-top: 100px; }
.form-intro { margin: 12px 0 28px; color: #5b6853; font-size: 14px; line-height: 1.7; }
.contact-location { border-top: 1px solid #dce4d7; background: #eef2e9; padding: 64px 0; }
.location-layout { display: grid; grid-template-columns: .85fr 1.15fr; gap: 64px; align-items: center; }
.location-copy h2 { max-width: 300px; }
.location-copy address { margin-top: 24px; font-style: normal; font-size: 16px; line-height: 1.8; color: #40533c; }
.location-copy p { margin-top: 18px; color: #5b6853; font-size: 14px; line-height: 1.7; }
.directions-link { display: inline-flex; gap: 28px; align-items: center; min-height: 48px; margin-top: 18px; border-bottom: 1px solid #88997b; color: #173e2c; font-size: 14px; font-weight: 600; }
.location-map { height: 340px; background: #dce4d7; border: 1px solid #ccd6c5; border-radius: 5px; overflow: hidden; }
.contact-services { padding-top: 40px; padding-bottom: 40px; }
.contact-services p { color: #64715b; font-size: 13px; margin-bottom: 16px; }
.contact-services > div { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 28px; }
.contact-services a { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 48px; padding: 10px 0; border-bottom: 1px solid #dce4d7; color: #173e2c; font-size: 14px; font-weight: 600; transition: border-color 180ms; }
.contact-services a:hover { border-color: #617e50; }
.contact-services a span { transition: transform 180ms; }
.contact-services a:hover span { transform: translateX(3px); }
.contact-page main a:focus-visible { outline: 2px solid #a98c43; outline-offset: 4px; }
@media(prefers-reduced-motion: no-preference) { .intro-layout { animation: site-copy-enter 500ms ease both; } }
@media(max-width: 1023px) { .intro-layout, .contact-layout, .location-layout { gap: 32px; grid-template-columns: .9fr 1.1fr; } .enquiry-panel { padding: 26px; } .contact-services > div { grid-template-columns: repeat(2,minmax(0,1fr)); } }
@media(max-width: 767px) {
  .mobile-enquiry-link { display: inline-flex; align-items: center; gap: 20px; min-height: 44px; margin-top: 14px; color: #dec17b; font-size: 14px; font-weight: 600; }
  .contact-intro { padding: 22px 0 34px; } .contact-breadcrumb { margin-bottom: 24px; }
  .intro-layout, .contact-layout, .location-layout { grid-template-columns: 1fr; gap: 30px; }
  .intro-layout { gap: 18px; } .intro-layout p { font-size: 16px; }
  .contact-main { padding: 32px 0 40px; } .contact-details { padding-top: 0; }
  .contact-page h2 { font-size: 25px; } .contact-method { margin-top: 20px; padding-top: 18px; }
  .contact-socials { margin-top: 8px; } .enquiry-panel { padding: 24px 20px; }
  .contact-location { padding: 40px 0; } .location-copy h2 { max-width: none; } .location-map { height: 280px; }
  .contact-services { padding-top: 30px; padding-bottom: 30px; } .contact-services > div { gap: 8px 24px; }
}
@media(max-width: 379px) { .contact-services > div { grid-template-columns: 1fr; } }
</style>
