<template>
<div class="roseberry-home" :class="{ 'halloween-off': !halloweenActive }" @keydown.esc="closeMenu">

<a class="skip" href="#main-content">Skip to content</a>

<FestiveBanner />
<header>
<div class="wrap masthead"><a href="/" aria-label="Roseberry Containers home"><img class="logo" src="/logo-nav.png" alt="Roseberry Containers" width="1423" height="458"></a>
<p class="brand-note">Based in Teesside.<br> Delivering across the UK.</p><a class="header-phone" href="tel:07793251550"><small>Speak to the team</small>07793 251550</a><a class="button gold header-quote" href="#contact">Get a quote </a><button ref="menuButton" class="menu-button" type="button" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen" aria-controls="primary-nav">Menu <span aria-hidden="true">☰</span></button>
</div>
<nav id="primary-nav" class="wrap navigation" :class="{ open: menuOpen }" @click="closeNavigation" aria-label="Main navigation"><a href="/" aria-current="page">Home</a><a href="/container-sales">Container Sales</a><a href="/container-hire">Container Hire</a><a href="/container-conversions">Conversions</a><a href="/self-storage">Self Storage</a><a href="/blog">Blog &amp; Guides</a><a href="#contact">Contact</a><a class="nav-depots" href="#depots">Our UK depots </a>
</nav>
<FestiveLights />
</header>
<main id="main-content">
<section ref="heroSection" class="hero" aria-labelledby="hero-title"><FestiveSnow /><svg class="season-web seasonal" viewBox="0 0 160 160" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1"><path d="M0 0L160 0M0 0L155 48M0 0L125 98M0 0L80 140M0 0L0 160"/><path d="M30 0Q25 8 29 9Q20 12 24 19Q13 20 15 27Q5 26 0 30M65 0Q56 18 62 19Q46 26 50 40Q31 44 30 58Q11 54 0 65M105 0Q90 29 100 31Q77 43 82 66Q51 72 49 95Q18 89 0 105M150 0Q128 42 144 44Q112 62 118 94Q74 104 70 135Q25 128 0 150"/></g></svg>
<div class="wrap hero-grid">
<div class="hero-content">
<p class="eyebrow">10ft, 20ft and 40ft containers</p>
<h1 id="hero-title">Shipping<br>containers.<br><em>For sale &amp; hire.</em>
</h1>
<p class="hero-description">New and used containers in 10ft, 20ft and 40ft sizes. We supply and deliver across the UK, with conversions and self storage also available.</p>
<div class="hero-actions"><a class="button gold" href="#contact">Get a container quote </a><a class="button secondary" href="#container-range">View the range </a>
</div>
<div class="hero-personal">
<p>Not sure where to start?<br><a href="tel:07793251550">Talk to us on <strong>07793 251550</strong></a>
</p>
</div>
</div>
<div class="hero-visual">
<div class="hero-image-frame"><svg class="season-bats seasonal" viewBox="0 0 180 90" aria-hidden="true" focusable="false"><defs><path id="bat" d="M0 15Q8 8 9 0L17 10L22 7L27 10L35 0Q36 8 44 15Q32 10 31 23Q24 17 22 29Q20 17 13 23Q12 10 0 15Z"/></defs><g fill="currentColor"><use href="#bat" transform="translate(6 21) rotate(-16) scale(1.25)"/><use href="#bat" transform="translate(94 5) rotate(15) scale(.85)"/><use href="#bat" transform="translate(127 51) rotate(-12) scale(.7)"/></g></svg><img class="hero-photo" src="/images/hero-bg.jpg" alt="Rows of green shipping containers at a depot" width="1024" height="991" fetchpriority="high"><FestiveGreetingCard /><img class="halloween-art" src="/images/seasonal/halloween-corner.png" alt="" width="800" height="533" aria-hidden="true">
</div><a class="hero-story" href="https://www.tiktok.com/@roseberrygroup1/video/7694342016905334019" target="_blank" rel="noopener"><span class="story-thumb"><img src="/images/video-stories/7694342016905334019.jpg" alt="" width="576" height="1018"><span aria-hidden="true">▶</span></span><span><small>Watch a delivery on TikTok</small><strong>A 20ft container arriving on site</strong></span><span class="sr-only">Watch on TikTok, opens in a new tab</span></a>
</div>
</div>
</section>
<div class="assurances">
<div class="wrap">
<p><strong>13 UK depots</strong><span>Nationwide supply</span>
</p>
<p><strong>New &amp; used</strong><span>A range of sizes and conditions</span>
</p>
<p><strong>Delivery to your site</strong><span>Access checked before booking</span>
</p>
<p><strong>Advice by phone</strong><a href="tel:07793251550">07793 251550</a>
</p>
</div>
</div>
<FreeGuideBanner />
<section class="section range" id="container-range" aria-labelledby="range-title">
<div class="wrap">
<div class="section-heading">
<div>
<p class="eyebrow">The container range</p>
<h2 id="range-title">Find the right fit.</h2>
</div>
<p>Compare 10ft, 20ft and 40ft containers.<br> We can help you choose a size and arrange delivery.</p>
</div>
<div class="product-grid">
<article class="product">
<div class="product-number">
<h3>10<span>FT CONTAINER</span>
</h3><span class="product-use">Compact storage</span>
</div><a class="product-image" href="/container-sales/10ft-containers"><img src="/container-10ft.jpg" alt="10ft green shipping container" width="1281" height="1024" loading="lazy"></a>
<p>Space for gardens, tools and workshops.</p><dl>
<div><dt>External length</dt><dd>3.0m</dd>
</div>
<div><dt>Width × height</dt><dd>2.44m × 2.59m</dd>
</div></dl>
<div class="product-actions"><a class="button outline" href="/container-sales/10ft-containers">View details<span class="sr-only"> of 10ft containers</span></a><a class="button dark size-enquiry" href="#enquiry-form" @click="chooseSize('10ft')" aria-label="Get a 10ft quote">Get a quote</a>
</div>
</article>
<article class="product">
<div class="product-number">
<h3>20<span>FT CONTAINER</span>
</h3><span class="product-use">Business storage</span>
</div><a class="product-image" href="/container-sales/20ft-containers"><img src="/container-20ft.jpg" alt="20ft green shipping container" width="353" height="444" loading="lazy"></a>
<p>A practical size for stock and equipment.</p><dl>
<div><dt>External length</dt><dd>6.06m</dd>
</div>
<div><dt>Width × height</dt><dd>2.44m × 2.59m</dd>
</div></dl>
<div class="product-actions"><a class="button outline" href="/container-sales/20ft-containers">View details<span class="sr-only"> of 20ft containers</span></a><a class="button dark size-enquiry" href="#enquiry-form" @click="chooseSize('20ft')" aria-label="Get a 20ft quote">Get a quote</a>
</div>
</article>
<article class="product">
<div class="product-number">
<h3>40<span>FT CONTAINER</span>
</h3><span class="product-use">Larger projects</span>
</div><a class="product-image" href="/container-sales/40ft-containers"><img src="/container-40ft.jpg" alt="40ft green shipping container" width="1170" height="955" loading="lazy"></a>
<p>More space for storage and conversions.</p><dl>
<div><dt>External length</dt><dd>12.19m</dd>
</div>
<div><dt>Width × height</dt><dd>2.44m × 2.59m</dd>
</div></dl>
<div class="product-actions"><a class="button outline" href="/container-sales/40ft-containers">View details<span class="sr-only"> of 40ft containers</span></a><a class="button dark size-enquiry" href="#enquiry-form" @click="chooseSize('40ft')" aria-label="Get a 40ft quote">Get a quote</a>
</div>
</article>
</div>
<div class="range-help">
<p>Choosing between sizes or conditions?</p>
<div><a href="/guides/shipping-container-prices-uk">Read the container buying guide</a><a href="#contact">Ask us for advice</a>
</div>
</div>
</div>
</section>
<section class="service-section" aria-labelledby="services-title">
<div class="wrap">
<div class="section-heading">
<div>
<p class="eyebrow">More than container sales</p>
<h2 id="services-title">Buy, hire or make it your own</h2>
</div>
<p>Sales, hire, conversions and self storage.<br> Start with the service that suits your plans.</p>
</div>
<div class="service-grid"><a href="/container-sales">
<h3>Buy a container.</h3>
<p>New and used containers in 10ft, 20ft and 40ft sizes, delivered to your site.</p><span class="service-link">Containers for sale </span></a><a href="/container-hire">
<h3>Hire extra space.</h3>
<p>Short and long-term container hire for sites, projects and business storage.</p><span class="service-link">Container hire </span></a><a href="/container-conversions">
<h3>Make it your own.</h3>
<p>Offices, shops and catering units, converted around your requirements.</p><span class="service-link">Container conversions </span></a><a href="/self-storage">
<h3>Store with us.</h3>
<p>Secure self storage with drive-up access and flexible rental.</p><span class="service-link">Self storage </span></a>
</div>
</div>
</section>
<section id="video-stories" class="section videos" aria-labelledby="videos-title">
<div class="wrap">
<div class="section-heading">
<div>
<p class="eyebrow">See it for yourself</p>
<h2 id="videos-title">See our containers<br> and deliveries</h2>
</div>
<p>Watch a delivery, take a closer look at a container, and hear James explain site access.</p>
</div>
<div class="video-grid"><a class="video-card" href="https://www.tiktok.com/@roseberrygroup1/video/7694342016905334019" target="_blank" rel="noopener">
<div class="video-image"><img src="/images/video-stories/7694342016905334019.jpg" alt="Container being lifted during a delivery" width="576" height="1018" loading="lazy"><span class="play" aria-hidden="true">▶</span>
</div>
<div class="video-caption"><span>Delivery</span>
<h3>A 20ft container, delivered.</h3>
<p>Watch on TikTok <span class="sr-only"> (opens in a new tab)</span>
</p>
</div></a><a class="video-card" href="https://www.tiktok.com/@roseberrygroup1/video/7612670577718873366" target="_blank" rel="noopener">
<div class="video-image"><img src="/images/video-stories/7612670577718873366.jpg" alt="Doors of a one-trip container" width="576" height="1024" loading="lazy"><span class="play" aria-hidden="true">▶</span>
</div>
<div class="video-caption"><span>One-trip containers</span>
<h3>A closer look at one-trip.</h3>
<p>Watch on TikTok <span class="sr-only"> (opens in a new tab)</span>
</p>
</div></a><a class="video-card" href="https://www.tiktok.com/@roseberrygroup1/video/7693157806085541142" target="_blank" rel="noopener">
<div class="video-image"><img src="/images/video-stories/7693157806085541142.jpg" alt="James explaining delivery access at a narrow lane" width="576" height="1024" loading="lazy"><span class="play" aria-hidden="true">▶</span>
</div>
<div class="video-caption"><span>Site access</span>
<h3>Will the delivery vehicle fit?</h3>
<p>Watch on TikTok <span class="sr-only"> (opens in a new tab)</span>
</p>
</div></a>
</div>
<div class="video-bottom">
<p>Every site is different. Send us your postcode and access details before booking.</p><a class="line-link light" href="#contact">Plan your delivery </a>
</div>
</div>
</section>
<section class="section delivery" aria-labelledby="delivery-title">
<div class="wrap delivery-layout">
<figure><img src="/images/delivery/crane-placement-poster.jpg" alt="Crane placing a green shipping container onto prepared ground" width="720" height="1272" loading="lazy"><figcaption>Crane-assisted container placement</figcaption>
</figure>
<div>
<p class="eyebrow">Container delivery</p>
<h2 id="delivery-title">We’ll help you<br> plan your delivery.</h2>
<p class="section-intro">The container is one part of the decision. We’ll also talk through the route, the access and where it needs to sit.</p><ol class="steps"><li><span>01</span>
<div>
<h3>Tell us what you need</h3>
<p>Container size, new or used, and what you plan to store.</p>
</div></li><li><span>02</span>
<div>
<h3>Show us your site</h3>
<p>Send the postcode, entrance and placement-area photos, including any narrow lanes or overhead obstructions.</p>
</div></li><li><span>03</span>
<div>
<h3>Agree the delivery plan</h3>
<p>We review access and the working space before confirming the vehicle and placement arrangements.</p>
</div></li></ol><a class="button dark" href="#contact">Talk to us about delivery </a>
</div>
</div>
</section>
<section class="depots section" id="depots" aria-labelledby="depot-title">
<div class="wrap depot-layout">
<div>
<p class="eyebrow">Nationwide coverage</p>
<h2 id="depot-title">13 UK depots.<br> One place to start.</h2>
<p>Find your nearest depot for container options and local delivery information.</p><a class="line-link" href="/container-sales/nationwide">View nationwide delivery </a>
</div>
<nav class="depot-grid" aria-label="Container sales by depot"><a href="/container-sales/teesside">Teesside </a><a href="/container-sales/felixstowe">Felixstowe </a><a href="/container-sales/tilbury">Tilbury </a><a href="/container-sales/southampton">Southampton </a><a href="/container-sales/birmingham">Birmingham </a><a href="/container-sales/liverpool">Liverpool </a><a href="/container-sales/manchester">Manchester </a><a href="/container-sales/leeds">Leeds </a><a href="/container-sales/doncaster">Doncaster </a><a href="/container-sales/newcastle">Newcastle </a><a href="/container-sales/immingham">Immingham </a><a href="/container-sales/newport">Newport </a><a href="/container-sales/bathgate">Bathgate </a>
</nav>
</div>
</section>
<section class="review-strip">
<div class="wrap">
<p class="eyebrow">From a customer</p><blockquote>“20ft container delivered with efficiency, great communication, great product as described.”</blockquote>
<p>Angus Fletcher · <a href="https://uk.trustpilot.com/review/roseberrycontainers.com" target="_blank" rel="noopener">Read reviews on Trustpilot</a>
</p>
</div>
</section>
<section class="recent-reviews" aria-labelledby="recent-reviews-title">
<div class="wrap">
<div class="recent-reviews-heading">
<h2 id="recent-reviews-title">Recent Trustpilot reviews</h2>
<p><strong>{{ TRUSTPILOT_RATING.ratingValue }} out of {{ TRUSTPILOT_RATING.bestRating }}</strong> from {{ TRUSTPILOT_RATING.reviewCount }} reviews</p>
</div>
<ul class="recent-reviews-grid"><li v-for="review in recentReviews" :key="review.name"><span class="review-stars" role="img" aria-label="Rated 5 out of 5">★★★★★</span><blockquote>“{{ review.quote }}”</blockquote><p><strong>{{ review.name }}</strong><span>{{ review.date }}</span></p></li></ul>
<a class="line-link" href="https://uk.trustpilot.com/review/roseberrycontainers.com" target="_blank" rel="noopener">Read all our reviews on Trustpilot<span class="sr-only"> (opens in a new tab)</span></a>
</div>
</section>
<section ref="contactSection" class="section contact" id="contact" aria-labelledby="contact-title">
<div class="wrap contact-layout">
<div>
<p class="eyebrow">Get in touch</p>
<h2 id="contact-title">Talk to us about<br> your container.</h2>
<p>Buying, hiring or planning a conversion?<br> Tell us what you need and where you need it.</p><a class="contact-phone" href="tel:07793251550">07793 251550</a><a class="contact-email" href="mailto:james@roseberrycontainers.com">james@roseberrycontainers.com</a><a class="line-link light" href="https://wa.me/447793251550" target="_blank" rel="noopener">Message us on WhatsApp</a>
<p class="address">Westerby Rd<br> Middlesbrough, TS3 8TD</p><a class="line-link light" href="https://maps.google.com/?q=Westerby+Road+Middlesbrough+TS3+8TD" target="_blank" rel="noopener">Find us on Google Maps</a>
</div>
<form @submit.prevent="submitEnquiry" :aria-busy="isSubmitting" id="enquiry-form" tabindex="-1" aria-labelledby="enquiry-heading">
<div class="form-heading"><svg class="quote-ghost seasonal" viewBox="0 0 100 115" aria-hidden="true" focusable="false"><path d="M14 100V49C14 6 82 6 82 49L87 104L70 94L57 108L42 94L27 104Z" fill="#ece8d6" stroke="#bdbda6" stroke-width="1.3"/><ellipse cx="37" cy="49" rx="5" ry="8" fill="#173e2c"/><ellipse cx="61" cy="49" rx="5" ry="8" fill="#173e2c"/><path d="M44 68Q51 75 57 67" fill="none" stroke="#173e2c" stroke-width="3" stroke-linecap="round"/></svg>
<h3 id="enquiry-heading">Ask about a container</h3>
<p>Include a size and delivery postcode if you know them.</p>
</div>
<fieldset class="quote-choices"><legend>Which size are you considering?</legend>
<div class="size-buttons"><button type="button" :aria-pressed="selectedSize === '10ft'" @click="chooseSize('10ft')">10ft</button><button type="button" :aria-pressed="selectedSize === '20ft'" @click="chooseSize('20ft')">20ft</button><button type="button" :aria-pressed="selectedSize === '40ft'" @click="chooseSize('40ft')">40ft</button><button type="button" :aria-pressed="selectedSize === 'Not sure'" @click="chooseSize('Not sure')">Not sure yet</button>
</div>
</fieldset>
<div class="fields"><label>Name <span>*</span><input name="name" maxlength="200" v-model="form.name" autocomplete="name" required></label><label>Email <span>*</span><input name="email" maxlength="320" v-model="form.email" type="email" autocomplete="email" required></label><label>Phone <small>(optional)</small><input name="phone" maxlength="30" v-model="form.phone" type="tel" autocomplete="tel"></label><label>Subject <span>*</span><input name="subject" maxlength="200" v-model="form.subject" placeholder="e.g. 20ft container hire" required></label><label class="field-full">Message <span>*</span><textarea name="message" maxlength="4900" v-model="form.message" rows="4" required></textarea></label>
</div>
<div class="form-actions"><button class="button dark" type="submit" :disabled="isSubmitting">{{ isSubmitting ? 'Sending…' : 'Send enquiry' }}</button><small>* Required fields</small>
</div>
<p id="form-status" role="status" aria-live="polite" :class="{ 'form-error': submitFailed }">{{ submitMessage }}</p>
</form>
</div>
</section>
</main>
<footer>
<FestiveFooterSnow class="festive-footer-snow" />
<div class="wrap footer-grid">
<div class="footer-brand"><img src="/logo-nav.png" alt="Roseberry Containers" width="1423" height="458" loading="lazy">
<p>Container sales, hire, conversions<br> and self storage.</p><a href="https://www.facebook.com/profile.php?id=100090823632941" target="_blank" rel="noopener">Facebook</a> · <a href="https://www.tiktok.com/@roseberrygroup1" target="_blank" rel="noopener">TikTok</a> &nbsp; <a href="https://www.instagram.com/roseberrystorage/" target="_blank" rel="noopener">Instagram</a>
</div>
<div>
<h3>Containers</h3><a href="/container-sales">Container sales</a><a href="/container-sales/10ft-containers">10ft containers</a><a href="/container-sales/20ft-containers">20ft containers</a><a href="/container-sales/40ft-containers">40ft containers</a><a href="/guides/shipping-container-prices-uk">Container prices guide</a>
</div>
<div>
<h3>Explore</h3><a href="/container-hire">Container hire</a><a href="/container-conversions">Conversions</a><a href="/self-storage">Self storage</a><a href="/container-sales/nationwide">Nationwide depots</a><a href="/blog">Blog &amp; guides</a>
</div>
<div>
<h3>Get in touch</h3><a href="tel:07793251550">07793 251550</a><a href="tel:07873082655">07873 082655</a><a href="/contact">Contact us</a>
<p>Westerby Rd<br> Middlesbrough, TS3 8TD</p>
</div>
</div>
<nav class="wrap footer-depots" aria-label="Depot locations"><a v-for="depot in depots" :key="depot.slug" :href="`/depots/${depot.slug}`">{{ depot.name }}</a>
</nav>
<div v-if="messages || closure" class="wrap festive-footer-note"><p v-if="messages" class="festive-footer-greeting"><span aria-hidden="true">✦</span> {{ messages.footer }} <span aria-hidden="true">✦</span></p><p v-if="closure">{{ closure.text }}</p></div>
<div class="wrap footer-bottom"><span>© {{ year }} Roseberry Containers</span><span>Container sales, hire, conversions and self storage</span>
</div>
</footer>
<a class="mobile-contact" :hidden="!showMobileQuote" href="#contact">Get a container quote </a>

</div>
</template>
<script setup lang="ts">

import { depots } from '~/utils/depots'
import { sendContainerEnquiry } from '~/utils/submitContainerEnquiry'
import { trackEvent } from '~/utils/trackEvent'
import { TRUSTPILOT_RATING } from '~/utils/container-sales-seo'

const { season, closure, messages, refresh: updateSeason } = useSeason()

// Exact extracts from 5-star Trustpilot reviews, newest first. Checked 26 December 2026.
// Refresh alongside TRUSTPILOT_RATING.
const recentReviews = [
  { name: 'Glyn', date: '4 December 2026', quote: 'Got a used 20ft container, came really quick and exactly as described…' },
  { name: 'Craig Manders', date: '23 October 2026', quote: 'These guys are brilliant, top notch communications from start to finish…' },
  { name: 'Dan', date: '23 September 2026', quote: 'Absolutely brilliant service from start to finish.' },
]

const config = useRuntimeConfig()
const year = new Date().getFullYear()
const halloweenActive = computed(() => season.value === 'halloween')
const menuOpen = ref(false)
const menuButton = ref<HTMLButtonElement | null>(null)
const heroSection = ref<HTMLElement | null>(null)
const contactSection = ref<HTMLElement | null>(null)
const showMobileQuote = ref(false)
const selectedSize = ref('Not sure')
const suggestedSubject = ref('')
const form = reactive({ name: '', email: '', phone: '', subject: '', message: '' })
const isSubmitting = ref(false)
const submitMessage = ref('')
const submitFailed = ref(false)
let observer: IntersectionObserver | undefined
let seasonTimer: ReturnType<typeof setInterval> | undefined

function closeNavigation(event: MouseEvent) {
  if ((event.target as HTMLElement).closest('a')) menuOpen.value = false
}
function closeMenu() {
  if (menuOpen.value) {
    menuOpen.value = false
    menuButton.value?.focus()
  }
}
function chooseSize(size: string) {
  selectedSize.value = size
  if (!form.subject || form.subject === suggestedSubject.value) {
    form.subject = size === 'Not sure' ? '' : `${size} container enquiry`
    suggestedSubject.value = form.subject
  }
}
onMounted(() => {
  // Pages left open still change theme on time.
  seasonTimer = setInterval(updateSeason, 60_000)
  document.addEventListener('visibilitychange', updateSeason)
  const visible = new Set<Element>()
  observer = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target))
    showMobileQuote.value = visible.size === 0
  })
  if (heroSection.value) observer.observe(heroSection.value)
  if (contactSection.value) observer.observe(contactSection.value)
})
onBeforeUnmount(() => {
  observer?.disconnect()
  if (seasonTimer) clearInterval(seasonTimer)
  document.removeEventListener('visibilitychange', updateSeason)
})
async function submitEnquiry() {
  if (isSubmitting.value) return
  isSubmitting.value = true
  submitMessage.value = ''
  submitFailed.value = false
  try {
    await sendContainerEnquiry(form, selectedSize.value, config.public.clientId)
    trackEvent('Enquiry sent', { form: 'Homepage' })
    submitMessage.value = 'Thank you. Your enquiry has been received and we’ll get back to you soon.'
    Object.assign(form, { name: '', email: '', phone: '', subject: '', message: '' })
    selectedSize.value = 'Not sure'
    suggestedSubject.value = ''
  } catch {
    submitFailed.value = true
    submitMessage.value = 'Your enquiry could not be sent. Please try again or call 07793 251550.'
  } finally {
    isSubmitting.value = false
  }
}

</script>
<style scoped>
/* Christmas theme hooks */
header{position:relative;z-index:6}
.hero-grid{position:relative;z-index:2}
.festive-footer-snow{margin-top:-52px;margin-bottom:34px}
.festive-footer-note{text-align:center;font-size:13px;padding-block:18px 4px;color:#a9b39c}
.festive-footer-greeting{color:#dfc27b;margin-bottom:4px}

.roseberry-home { font-weight:400; }
.roseberry-home p { margin-top:0; }
.roseberry-home{--forest:#163e2e;--deep:#102d22;--green:#244b38;--stone:#ebe6da;--stone-deep:#dedccb;--sage:#d5d9c8;--gold:#dec58b;--ink:#1c3829;--muted:#586353;--line:#c4c9b6;--serif:Georgia,'Times New Roman',serif;--sans:Arial,Helvetica,sans-serif}
*{box-sizing:border-box}:global(html){scroll-behavior:smooth;scroll-padding-top:24px}.roseberry-home{margin:0;background:var(--stone);color:var(--ink);font-family:var(--sans);line-height:1.55;-webkit-font-smoothing:antialiased}img{max-width:100%}a{color:inherit;text-decoration:none}button,input,textarea{font:inherit}button{cursor:pointer}button,a,input,textarea{-webkit-tap-highlight-color:transparent}button:focus-visible,a:focus-visible,input:focus-visible,textarea:focus-visible{outline:3px solid #bb8527;outline-offset:5px}.wrap{max-width:1320px;margin:auto;padding-inline:60px}.sr-only{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}.skip{position:fixed;top:-100px;left:20px;padding:12px 20px;background:var(--gold);z-index:30}.skip:focus{top:12px}
.preview-bar{background:#0c241b;color:#cfc9b7;display:flex;align-items:center;justify-content:space-between;gap:20px;padding:7px 24px;font-size:10px;letter-spacing:.08em}.preview-bar button{border:0;padding:2px 0;background:none;color:#e7d9b5;display:flex;align-items:center;gap:8px;font-size:12px;letter-spacing:0}.toggle-track{width:27px;height:15px;border:1px solid #bba66e;border-radius:10px;display:block;position:relative}.toggle-track:after{content:'';position:absolute;top:2px;right:2px;width:9px;height:9px;border-radius:50%;background:#e3ca8e}.halloween-off .toggle-track:after{right:14px}
header{background:var(--forest);color:#ebe6d5}.masthead{min-height:112px;display:flex;align-items:center;gap:35px}.logo{display:block;width:262px;height:auto}.brand-note{font-size:13px;line-height:1.8;color:#c6d0bd;border-left:1px solid #58715a;padding-left:28px}.header-phone{margin-left:auto;font-size:21px;letter-spacing:.02em}.header-phone small{display:block;font-size:10px;letter-spacing:.11em;text-transform:uppercase;margin-bottom:4px;color:#c4cfba}.button{display:inline-flex;align-items:center;justify-content:space-between;gap:30px;min-height:50px;padding:14px 23px;border:1px solid transparent;font-size:13px;font-weight:700;line-height:1.4;transition:background .18s,color .18s}.gold{background:var(--gold);color:var(--deep)}.gold:hover{background:#eddaa6}.dark{background:var(--forest);color:#f3ecda}.dark:hover{background:#2b563c}.navigation{display:flex;gap:30px;align-items:center;min-height:53px;border-top:1px solid #43624c;font-size:13px}.navigation a{padding:14px 0;position:relative}.navigation a:hover{color:var(--gold)}.navigation a[aria-current]:after{content:'';position:absolute;bottom:8px;left:0;right:0;height:1px;background:var(--gold)}.nav-depots{margin-left:auto;color:var(--gold)}.menu-button{display:none}
.hero{position:relative;isolation:isolate;background:var(--deep);color:#f5efe0;overflow:hidden}.hero-photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:70% 52%;z-index:-3}.hero-shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(9,29,19,.94),rgba(14,35,22,.79) 40%,rgba(13,29,18,.15) 84%);z-index:-2}.hero-content{padding-block:75px 80px;position:relative;z-index:2}.eyebrow{font-size:10px;line-height:1.6;letter-spacing:.17em;font-weight:700;text-transform:uppercase;margin:0 0 18px}.hero .eyebrow{color:var(--gold)}h1{font-family:var(--serif);font-size:clamp(44px,5.7vw,79px);font-weight:400;letter-spacing:-.045em;line-height:1.07;margin:0 0 26px;max-width:820px}h1 em{color:#e4d4a8;font-weight:400}.hero-description{max-width:477px;font-size:15px;line-height:1.9;color:#d9dfcd;margin:0}.hero-actions{display:flex;align-items:center;gap:30px;margin-top:31px}.line-link{display:inline-flex;align-items:center;justify-content:space-between;gap:25px;border-bottom:1px solid #9ea88e;padding:10px 0;font-size:13px;font-weight:600;min-height:44px}.line-link.light{border-color:#8a977e;color:#e7dfc8}.line-link:hover{color:#886423}.line-link.light:hover{color:var(--gold)}.hero-small{margin:22px 0 0;font-size:12px;color:#c6d0bd}.hero-small a{text-decoration:underline;text-underline-offset:3px}.halloween-art{position:absolute;bottom:0;right:2%;width:325px;height:auto;pointer-events:none;z-index:1}.halloween-off .halloween-art{display:none}
.assurances{background:#274632;color:#eae4cc;border-top:1px solid #747457}.assurances .wrap{display:grid;grid-template-columns:repeat(4,1fr);padding-block:23px}.assurances p{margin:0;padding-inline:26px;border-left:1px solid #52654b;font-size:13px}.assurances p:first-child{padding-left:0;border:0}.assurances strong{display:block;font-weight:500;font-size:15px;margin-bottom:3px}.assurances span,.assurances a{color:#c3ccb7;font-size:12px}
.section{padding-block:85px}.section-heading{display:flex;align-items:end;justify-content:space-between;gap:50px;margin-bottom:37px}.section-heading h2,h2{font-family:var(--serif);font-size:clamp(34px,3.5vw,48px);line-height:1.1;letter-spacing:-.04em;font-weight:400;margin:0}.section-heading>p{max-width:370px;color:var(--muted);font-size:13px;line-height:1.8;margin:0 0 3px}.section-heading .eyebrow{color:#686c50;margin-bottom:12px}.product-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px}.product-image{display:block;position:relative;overflow:hidden;background:#c9cebc}.product-image img{width:100%;height:auto;aspect-ratio:1.18;object-fit:cover;display:block;transition:transform .25s}.product-image:hover img{transform:scale(1.025)}.image-arrow{position:absolute;bottom:0;right:0;display:grid;place-items:center;width:43px;height:43px;background:var(--gold);font-size:22px}.product-title{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-top:21px}.product-title h3{font-size:30px;font-weight:400;letter-spacing:-.04em;line-height:1.1;margin:0}.product-title h3 span{font-size:13px;letter-spacing:0;margin-left:4px}.product-use{font-size:10px;color:#5e674f}.product>p{font-size:13px;color:var(--muted);margin:12px 0 17px}.product dl{display:grid;gap:7px;padding-block:15px;margin:0 0 9px;border-top:1px solid var(--line);border-bottom:1px solid var(--line);font-size:12px}.product dl div{display:flex;justify-content:space-between;gap:10px}.product dt{color:var(--muted)}.product dd{margin:0}.product>.line-link{display:flex;border:0}.range-help{border-top:1px solid #b9c2aa;display:flex;justify-content:space-between;align-items:center;gap:25px;margin-top:33px;padding-top:21px;font-size:13px}.range-help p{margin:0}.range-help div{display:flex;gap:25px}.range-help a{text-decoration:underline;text-underline-offset:4px}
.service-section{background:var(--stone-deep);padding-block:65px}.service-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}.service-grid>a{display:flex;flex-direction:column;padding:5px 24px 0;border-left:1px solid #b8bfaa}.service-grid>a:first-child{padding-left:0;border:0}.service-grid>a:last-child{padding-right:0}.service-no{font-size:10px;letter-spacing:.12em;color:#657052}.service-grid h3{font-family:var(--serif);font-size:25px;font-weight:400;letter-spacing:-.02em;line-height:1.16;margin:18px 0 13px;max-width:220px}.service-grid p{font-size:13px;color:var(--muted);line-height:1.8;margin:0 0 26px}.service-link{display:flex;align-items:center;justify-content:space-between;font-size:13px;margin-top:auto;padding-bottom:7px;border-bottom:1px solid #adb89e}.service-grid>a:hover .service-link{border-color:var(--forest)}
.videos{background:#1e3a2b;color:#ece5d2}.videos .section-heading>p{color:#becab6}.videos .section-heading .eyebrow{color:var(--gold)}.video-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px}.video-card{display:block}.video-image{height:340px;position:relative;background:#11291d;overflow:hidden}.video-image img{display:block;width:100%;height:100%;object-fit:contain}.play{position:absolute;top:25%;left:50%;transform:translate(-50%,-50%);width:54px;height:54px;display:grid;place-items:center;padding-left:3px;background:#e5d2a4;color:#173a26;border-radius:50%;border:1px solid #eedfb7;font-size:17px;transition:background .2s}.video-card:hover .play{background:#f5e6c1}.video-caption{padding:21px 0 0}.video-caption>span{font-size:9px;letter-spacing:.14em;color:#b9c6ac}.video-caption h3{font-family:var(--serif);font-size:25px;font-weight:400;line-height:1.2;margin:10px 0 12px;letter-spacing:-.02em}.video-caption p{font-size:12px;color:var(--gold);margin:0;display:flex;justify-content:space-between}.video-bottom{display:flex;justify-content:space-between;align-items:center;gap:28px;border-top:1px solid #53654b;margin-top:33px;padding-top:18px}.video-bottom p{font-size:13px;color:#becab6;max-width:600px;margin:0}
.delivery-layout{display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:center}.delivery figure{margin:0;position:relative;background:#c2c6b1}.delivery figure img{display:block;width:100%;height:560px;object-fit:cover;object-position:50% 43%}.delivery figcaption{position:absolute;bottom:0;left:0;right:0;padding:17px 21px;background:#213b2b;color:#dedfc9;font-size:10px;letter-spacing:.07em}.section-intro{font-size:14px;line-height:1.8;color:var(--muted);margin:22px 0}.steps{list-style:none;margin:28px 0;padding:0}.steps li{display:flex;gap:18px;border-top:1px solid var(--line);padding:17px 0}.steps li>span{font-size:12px;color:#6b7156;padding-top:4px}.steps h3{font-size:14px;font-weight:600;margin:0 0 5px}.steps p{font-size:13px;line-height:1.75;color:var(--muted);margin:0}
.depots{background:var(--sage)}.depot-layout{display:grid;grid-template-columns:.85fr 1.15fr;gap:85px;align-items:center}.depot-layout>div>p:not(.eyebrow){color:var(--muted);font-size:13px;line-height:1.8;max-width:315px;margin:24px 0 14px}.depot-grid{display:grid;grid-template-columns:1fr 1fr;column-gap:30px}.depot-grid a{display:flex;justify-content:space-between;gap:20px;border-bottom:1px solid #aeb99e;padding:12px 0;font-size:13px;min-height:44px}.depot-grid a:hover{color:#725b22}.review-strip{padding-block:55px;background:#dfe1d0;text-align:center}.review-strip .wrap{max-width:850px}.review-strip blockquote{font-family:var(--serif);font-size:27px;line-height:1.4;letter-spacing:-.02em;margin:0 0 18px}.review-strip p:last-child{font-size:12px;color:#5c684f;margin:0}.review-strip a{text-decoration:underline;text-underline-offset:4px}
.contact{background:var(--forest);color:#eee6cf}.contact-layout{display:grid;grid-template-columns:.85fr 1.15fr;gap:90px}.contact .eyebrow{color:var(--gold)}.contact-layout>div>p:not(.eyebrow){color:#c7d2ba;font-size:13px;line-height:1.8;margin:24px 0}.contact-phone{display:block;font-family:var(--serif);font-size:35px;letter-spacing:-.02em;margin:28px 0 10px}.contact-email{display:block;font-size:13px;margin-bottom:15px;overflow-wrap:anywhere}.contact .address{font-size:13px!important;margin-top:32px!important}form{background:#e7e3d6;color:var(--ink);padding:32px}.form-heading h3{font-family:var(--serif);font-size:28px;letter-spacing:-.03em;font-weight:400;margin:0 0 8px}.form-heading p{font-size:13px;color:var(--muted);margin:0 0 24px}.fields{display:grid;grid-template-columns:1fr 1fr;gap:18px 20px}.fields label{font-size:13px;display:block}.fields small{font-size:10px;color:var(--muted)}.fields input,.fields textarea{display:block;width:100%;border:1px solid #b0baa3;background:#f3f0e5;color:var(--ink);padding:10px 12px;margin-top:7px;min-height:44px;border-radius:0;font-size:15px}.fields textarea{resize:vertical;min-height:110px}.fields input::placeholder{font-size:12px;color:#66725d}.field-full{grid-column:1/-1}.form-actions{display:flex;align-items:center;gap:20px;margin-top:22px}.form-actions small,.form-note{font-size:10px;color:#596650}.form-note{margin:17px 0 0}#form-status{font-size:13px;margin:0}#form-status:not(:empty){margin-top:16px;padding:12px;background:#d5ddc8}
footer{background:var(--deep);color:#c8d0b9;padding-top:52px}.footer-grid{display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;gap:38px}.footer-brand img{width:235px;height:auto;display:block}.footer-grid h3{font-size:12px;text-transform:uppercase;letter-spacing:.1em;color:#e2d6b7;margin:0 0 19px}.footer-grid a,.footer-grid p{font-size:12px;line-height:1.85}.footer-grid>div:not(.footer-brand)>a{display:block;margin-bottom:7px}.footer-grid a:hover{text-decoration:underline}.footer-brand p{margin:20px 0}.footer-bottom{display:flex;justify-content:space-between;gap:20px;margin-top:40px;padding-block:20px;border-top:1px solid #3e5840;font-size:10px;color:#aebaa0}.mobile-contact{display:none}
@media(min-width:1500px){.hero-photo{object-position:50% 50%}.halloween-art{right:8%}}
@media(max-width:1100px){.wrap{padding-inline:34px}.masthead{gap:24px}.logo{width:233px}.brand-note{display:none}.navigation{gap:24px;font-size:12px}.hero-content{padding-block:66px}.halloween-art{width:265px;right:1%}.product-grid,.video-grid{gap:20px}.product-title{display:block}.product-use{display:block;margin-top:8px}.delivery-layout,.depot-layout,.contact-layout{gap:45px}.service-grid>a{padding-inline:18px}.service-grid h3{font-size:23px}.footer-grid{gap:25px}.video-image{height:310px}}
@media(max-width:800px){.wrap{padding-inline:24px}.header-quote{display:none}.masthead{min-height:95px}.header-phone{font-size:18px}.navigation{gap:18px}.navigation a{font-size:10px}.nav-depots{display:none}.hero-content{padding-block:58px 100px}h1{font-size:58px}.hero-description{max-width:440px}.hero-shade{background:linear-gradient(90deg,rgba(9,29,19,.93),rgba(13,32,20,.65))}.halloween-art{width:230px}.assurances p{padding-inline:15px}.assurances strong{font-size:13px}.assurances span,.assurances a{font-size:10px}.section{padding-block:64px}.section-heading{gap:25px}.section-heading>p{font-size:13px;max-width:270px}.product-title h3{font-size:27px}.product-title h3 span{font-size:10px}.product p{min-height:36px}.product dl div{display:block}.product dd{margin-top:2px}.service-grid{grid-template-columns:1fr 1fr;gap:35px 30px}.service-grid>a:nth-child(3){border:0;padding-left:0}.service-grid>a:nth-child(2){padding-right:0}.service-grid h3{max-width:100%}.video-image{height:280px}.video-caption h3{font-size:22px}.delivery-layout{gap:32px}.delivery figure img{height:570px}.depot-layout{gap:35px}.contact-layout{gap:30px}form{padding:25px}.contact-phone{font-size:28px}.footer-grid{grid-template-columns:1.2fr 1fr 1fr}.footer-grid>div:last-child{grid-column:2/4}.footer-brand img{width:210px}}
@media(max-width:640px){:global(html){scroll-padding-top:15px}.roseberry-home{padding-bottom:62px}.wrap{padding-inline:21px}.preview-bar{padding:7px 15px;font-size:9px}.preview-detail{display:none}.preview-bar button{font-size:10px}.masthead{min-height:91px;justify-content:space-between;gap:12px}.logo{width:215px}.header-phone{display:none}.menu-button{display:flex;align-items:center;gap:8px;background:transparent;color:#e5d8b8;border:1px solid #829273;padding:10px 12px;font-size:13px;min-height:44px}.navigation{display:none;grid-template-columns:1fr 1fr;gap:0 20px;padding-block:12px;border-bottom:1px solid #4b664e}.navigation.open{display:grid}.navigation a{font-size:13px;min-height:44px;padding:12px 0}.nav-depots{display:block;margin:0}.navigation a[aria-current]:after{right:auto;width:35px}.hero-content{padding-top:42px;padding-bottom:123px}.hero .eyebrow{font-size:9px;letter-spacing:.13em;margin-bottom:22px}h1{font-size:46px;line-height:1.04;letter-spacing:-.055em;max-width:400px;margin-bottom:22px}h1 br{display:none}h1 em{display:block;margin-top:5px}.hero-description{font-size:13px;line-height:1.8;max-width:365px}.hero-actions{gap:20px;flex-wrap:wrap;margin-top:25px}.hero-actions .button{font-size:13px;padding:14px 18px;gap:20px}.hero-actions .line-link{font-size:13px;gap:12px}.hero-small{font-size:10px;margin-top:19px;max-width:215px}.halloween-art{width:190px;right:3px;bottom:-3px}.hero-photo{object-position:62% center}.hero-shade{background:rgba(12,32,21,.80)}.assurances .wrap{grid-template-columns:1fr 1fr;row-gap:16px;padding-block:20px}.assurances p{padding:0 10px 0 16px}.assurances p:nth-child(3){border:0;padding-left:0}.assurances strong{font-size:13px}.assurances span,.assurances a{font-size:10px}.section{padding-block:49px}.section-heading{display:block;margin-bottom:26px}.section-heading h2,h2{font-size:37px;line-height:1.1}.section-heading>p{max-width:100%;margin:18px 0 0;line-height:1.8}.section-heading>p br{display:none}.eyebrow{font-size:9px;margin-bottom:14px}.product-grid{grid-template-columns:1fr;gap:34px}.product-image img{aspect-ratio:1.35}.product-title{display:flex;align-items:center;margin-top:17px}.product-title h3{font-size:32px}.product-title h3 span{font-size:13px}.product-use{margin-top:0;font-size:10px}.product>p{min-height:0;margin:10px 0 14px}.product dl{grid-template-columns:1fr 1fr;font-size:12px;padding-block:12px}.product dl div{display:block}.product dl div+div{border-left:1px solid var(--line);padding-left:20px}.product dd{margin-top:5px;font-size:13px}.product>.line-link{font-size:13px}.range-help{display:block;margin-top:24px;padding-top:19px}.range-help p{font-size:13px}.range-help div{display:flex;flex-wrap:wrap;gap:5px 18px;margin-top:10px}.range-help a{padding:9px 0;font-size:12px}.service-section{padding-block:47px}.service-grid{gap:25px 19px}.service-grid>a{padding:0;border:0;border-top:1px solid #b5bea5;padding-top:19px!important}.service-grid>a:first-child{border-top:1px solid #b5bea5}.service-no{font-size:8px}.service-grid h3{font-size:24px;line-height:1.15;margin-top:12px}.service-grid p{font-size:12px;margin-bottom:18px}.service-link{font-size:12px;gap:5px;min-height:38px}.video-grid{grid-template-columns:1fr;gap:26px}.video-card{display:grid;grid-template-columns:112px 1fr;gap:20px;align-items:center;border-bottom:1px solid #4b6347;padding-bottom:25px}.video-image{height:185px}.video-caption{padding:0}.video-caption>span{font-size:8px}.video-caption h3{font-size:25px;margin:11px 0 17px}.video-caption p{font-size:12px;justify-content:flex-start;gap:20px}.play{width:40px;height:40px;font-size:13px;top:24%}.video-bottom{display:block;border:0;margin-top:0;padding-top:0}.video-bottom p{font-size:13px}.video-bottom a{margin-top:14px}.delivery-layout{grid-template-columns:1fr;gap:33px}.delivery figure img{height:340px;object-position:center 43%}.delivery figcaption{font-size:9px;padding:12px 16px}.section-intro{font-size:13px;margin:18px 0}.steps{margin:20px 0}.steps li{padding-block:15px}.delivery h2 br{display:none}.depot-layout{grid-template-columns:1fr;gap:24px}.depot-layout>div>p:not(.eyebrow){margin:18px 0 7px;max-width:100%;font-size:13px}.depot-grid{column-gap:23px}.depot-grid a{font-size:13px}.review-strip{padding-block:42px}.review-strip blockquote{font-size:24px}.review-strip p:last-child{font-size:10px}.contact-layout{grid-template-columns:1fr;gap:32px}.contact-layout>div>p:not(.eyebrow){margin:19px 0;font-size:13px}.contact-phone{font-size:35px;margin-top:22px}.contact-email{font-size:13px}.contact .address{margin-top:20px!important;font-size:12px!important}form{padding:23px 18px}.form-heading h3{font-size:27px}.fields{grid-template-columns:1fr;gap:17px}.fields label{font-size:13px}.fields input,.fields textarea{font-size:16px}.form-actions{gap:15px}.form-actions .button{flex:1}.footer-grid{grid-template-columns:1fr 1fr;gap:31px 22px}.footer-brand{grid-column:1/-1}.footer-brand img{width:226px}.footer-grid>div:last-child{grid-column:1/-1}.footer-grid h3{margin-bottom:12px}.footer-grid a,.footer-grid p{font-size:13px}.footer-grid>div:not(.footer-brand)>a{margin-bottom:5px;min-height:32px;padding-block:5px}.footer-bottom{display:block;margin-top:24px;font-size:9px}.footer-bottom span{display:block;margin-block:5px}.mobile-contact{position:fixed;z-index:10;bottom:0;left:0;right:0;display:flex;align-items:center;justify-content:space-between;gap:20px;background:var(--gold);color:var(--deep);height:62px;padding:18px 24px;font-size:13px;font-weight:700;border-top:1px solid #a58e55}.mobile-contact[hidden]{display:none}}
@media(max-width:360px){.wrap{padding-inline:17px}.logo{width:194px}.menu-button{padding:10px 8px}h1{font-size:42px}.hero-actions{gap:10px}.hero-actions .button{padding-inline:15px}.hero-actions .line-link{font-size:12px}.video-card{grid-template-columns:95px 1fr;gap:16px}.video-image{height:170px}.video-caption h3{font-size:22px}.product-title h3{font-size:29px}.service-grid h3{font-size:22px}}
@media(prefers-reduced-motion:reduce){:global(html){scroll-behavior:auto}*,*:before,*:after{transition:none!important}}

/* Keep the year-round mobile hero compact when the seasonal artwork is absent. */
@media(max-width:640px){.halloween-off .hero-content{padding-bottom:48px}}

@media(max-width:640px){.hero-actions{gap:14px}.hero-actions .button{font-size:12px}.hero-actions .line-link{font-size:12px}}

.halloween-art{transform:translateY(16%)}
/* V8: brighter photography, stronger scale and a more practical enquiry path. */
.roseberry-home{--stone:#e4e3d5;--stone-deep:#ced5c3;--sage:#c4ceba;--gold:#ddc181;--forest:#173e2c;--deep:#102c20;--ink:#193d29}
.wrap{max-width:1440px;padding-inline:64px}.masthead{min-height:106px}.navigation{min-height:50px}.logo{width:247px}.brand-note{font-size:12px}.button{min-height:52px;padding:15px 23px;border-radius:2px}.hero{background:var(--forest);overflow:hidden}.hero-grid{display:grid;grid-template-columns:1fr 1fr;gap:55px;padding-block:40px 48px;align-items:center}.hero-content{padding:0}.hero .eyebrow{font-size:10px;letter-spacing:.13em;display:flex;align-items:center;gap:12px;margin-bottom:25px}.eyebrow-rule{width:25px;height:1px;background:var(--gold);flex-shrink:0}h1{font-family:Arial,Helvetica,sans-serif;font-size:clamp(54px,5.5vw,80px);font-weight:600;letter-spacing:-.065em;line-height:.99;margin-bottom:26px}h1 em{font-family:var(--serif);font-size:.84em;letter-spacing:-.055em;display:block;font-weight:400;margin-top:13px;line-height:1.08;white-space:nowrap}.hero-description{font-size:15px;line-height:1.85;max-width:400px;color:#d3ddcc}.hero-actions{gap:24px;margin-top:28px;flex-wrap:wrap}.hero-personal{display:flex;align-items:center;gap:15px;margin-top:31px}.personal-line{height:35px;width:2px;background:#8c9c70}.hero-personal p{font-size:11px;line-height:1.8;margin:0;color:#b9c8af}.hero-personal a{color:#e2e7d4;font-size:12px}.hero-personal strong{font-weight:500}.hero-visual{min-width:0}.hero-image-frame{position:relative;height:440px;background:#738574;overflow:hidden}.hero-photo{position:static;width:100%;height:100%;object-fit:cover;object-position:center 48%;z-index:auto;filter:none}.image-caption{position:absolute;top:18px;left:18px;padding:8px 11px;background:var(--deep);color:#dfdcc6;font-size:8px;letter-spacing:.12em}.halloween-art{width:230px;right:0;bottom:0;transform:translateY(16%)}.hero-story{display:flex;align-items:center;gap:19px;background:#c8d0bb;color:var(--deep);padding:13px 19px 13px 13px;min-height:89px}.story-thumb{display:block;position:relative;width:62px;height:62px;flex-shrink:0;overflow:hidden}.story-thumb img{width:100%;height:100%;object-fit:cover;object-position:50% 30%;display:block}.story-thumb>span{position:absolute;inset:0;display:grid;place-items:center;font-size:18px;color:#fff;background:#132b2150}.hero-story small{display:block;font-size:8px;letter-spacing:.11em;margin-bottom:6px}.hero-story strong{font-size:18px;letter-spacing:-.035em;font-weight:500}.story-arrow{font-size:25px;margin-left:auto}.hero-story:hover{background:#d8dfcd}.assurances{background:#102f22;border-top:1px solid #4c6246}.assurances .wrap{padding-block:23px}.assurances strong{font-size:14px}.assurances p{padding-inline:30px}.assurances span,.assurances a{font-size:11px}
.section{padding-block:86px}.section-heading h2,h2{font-size:48px;line-height:1.05}.section-heading{margin-bottom:39px}.section-heading>p{font-size:14px}.product-grid{gap:26px}.product{position:relative;background:#d5d9c8;padding:17px 17px 8px}.product-number{font-size:50px;font-weight:500;letter-spacing:-.07em;line-height:1;margin:0 0 16px;display:flex;align-items:baseline;gap:8px}.product-number span{font-size:10px;letter-spacing:.08em;color:#526447}.product-image img{aspect-ratio:1.28}.product-title{margin-top:20px}.product-title h3{font-size:24px}.product-title h3 span{font-size:12px}.product-use{font-size:10px}.product>p{font-size:13px;min-height:20px}.product dl{font-size:12px;border-color:#adbba0}.product>.line-link{display:inline-flex;width:47%;font-size:12px;gap:12px}.size-enquiry{display:inline-flex;justify-content:flex-end;gap:10px;width:51%;font-size:12px;padding-block:13px;color:#25472e}.size-enquiry:hover{text-decoration:underline;text-underline-offset:5px}.range-help{margin-top:26px}.service-section{background:var(--sage);padding-block:64px}.service-grid h3{font-family:var(--sans);font-size:26px;font-weight:500;letter-spacing:-.035em}.service-grid p{font-size:13px}.service-link{font-size:13px}.service-grid>a{padding-inline:24px}.service-no{color:#455c3e}.service-grid>a:hover h3{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px}.videos{background:#153726}.videos .section-heading{align-items:center}.video-grid{gap:25px}.video-image{height:370px;background:#0c281b}.video-caption h3{font-size:28px}.video-caption p{font-size:12px}.play{width:48px;height:48px;font-size:15px;top:24%}.delivery{background:#dddccf}.delivery-layout{gap:70px}.delivery figure img{height:530px}.delivery figcaption{background:#153726;font-size:11px;letter-spacing:0}.steps p{font-size:13px}.depot-layout{grid-template-columns:.9fr 1.1fr}.depot-grid a{font-size:14px}.review-strip{background:#d7dcc9}.review-strip blockquote{font-size:32px;line-height:1.3}.review-strip .wrap{max-width:950px}.contact-layout{grid-template-columns:.85fr 1.15fr;gap:65px}.contact h2{font-size:54px}.contact-layout>div>p:not(.eyebrow){font-size:15px}.contact-phone{font-size:40px}.quote-choices{border:0;margin:0 0 24px;padding:0}.quote-choices legend{font-size:12px;margin-bottom:12px}.size-buttons{display:grid;grid-template-columns:1fr 1fr 1fr 1.5fr;gap:7px}.size-buttons button{background:transparent;border:1px solid #aeb9a1;color:var(--ink);min-height:44px;font-size:12px;padding:8px}.size-buttons button[aria-pressed=true]{background:var(--forest);color:#eae2ca;border-color:var(--forest)}form{background:#dce0ce;padding:31px}.fields input,.fields textarea{background:#edf0e3}.form-heading h3{font-size:30px}.form-actions .button{min-width:180px}.footer-grid a{font-size:12px}
@media(min-width:1500px){.halloween-art{right:0}.hero-image-frame{height:485px}.hero-grid{gap:80px}}
@media(max-width:1100px){.wrap{padding-inline:35px}.hero-grid{gap:30px}.hero-image-frame{height:415px}h1{font-size:61px}.hero .eyebrow{font-size:9px;letter-spacing:.08em}.hero-actions{gap:15px}.hero-actions .button{font-size:12px;padding-inline:17px}.hero-actions .line-link{font-size:12px}.product-grid{gap:17px}.product{padding:13px 13px 7px}.product-title{display:block}.product-title h3{font-size:24px}.product-use{margin-top:6px}.size-enquiry,.product>.line-link{font-size:11px}.video-image{height:330px}.section-heading h2,h2{font-size:43px}.contact h2{font-size:45px}.contact-layout{gap:35px}.size-buttons{gap:5px}.size-buttons button{font-size:11px}.service-grid h3{font-size:23px}}
@media(max-width:800px){.wrap{padding-inline:25px}.logo{width:225px}.hero-grid{gap:25px;padding-block:36px}.hero-image-frame{height:420px}h1{font-size:49px}.hero .eyebrow{font-size:8px;gap:8px}.eyebrow-rule{width:15px}.hero-description{font-size:13px}.hero-actions{gap:10px}.hero-actions .button{min-height:47px}.hero-actions .line-link{min-height:40px}.hero-personal{margin-top:20px}.hero-story{gap:11px;padding:10px}.story-thumb{width:46px;height:52px}.hero-story small{font-size:7px}.hero-story strong{font-size:15px}.story-arrow{font-size:20px}.halloween-art{width:190px}.assurances p{padding-inline:14px}.assurances strong{font-size:12px}.assurances span,.assurances a{font-size:10px}.section{padding-block:60px}.section-heading>p{font-size:13px;max-width:245px}.section-heading h2,h2{font-size:37px}.product-number{font-size:42px}.product-title h3{font-size:22px}.product>p{font-size:12px;min-height:38px}.product>.line-link,.size-enquiry{width:100%;display:flex;justify-content:space-between}.size-enquiry{border-top:1px solid #b7c1a9;min-height:44px}.product dl{font-size:11px}.service-grid h3{font-size:25px}.video-image{height:300px}.video-caption h3{font-size:23px}.delivery-layout{gap:30px}.delivery figure img{height:540px}.depot-grid a{font-size:13px}.contact-layout{grid-template-columns:1fr;gap:30px}.contact-layout>div{max-width:500px}.fields{grid-template-columns:1fr 1fr}.contact h2 br{display:none}.contact-phone{margin-top:20px}.contact .address{margin-top:15px!important}.size-buttons button{font-size:13px}}
@media(max-width:640px){.wrap{padding-inline:21px}.masthead{min-height:88px}.logo{width:210px}.hero-grid{display:flex;flex-direction:column;gap:29px;padding-top:31px;padding-bottom:25px}.hero-content,.halloween-off .hero-content{padding:0;width:100%}.hero .eyebrow{font-size:9px;letter-spacing:.06em;margin-bottom:22px}.eyebrow-rule{width:21px}h1{font-size:54px;line-height:.98;margin-bottom:22px;max-width:100%}h1 br{display:block}h1 em{font-size:.84em;line-height:1.06;margin-top:9px}.hero-description{font-size:13px;line-height:1.8;max-width:100%}.hero-actions{gap:18px;margin-top:23px;flex-wrap:nowrap}.hero-actions .button{font-size:12px;padding-inline:15px;gap:15px}.hero-actions .line-link{font-size:12px;gap:12px}.hero-personal{margin-top:21px}.hero-personal p{font-size:10px}.hero-personal a{font-size:11px}.hero-personal p br{display:none}.personal-line{height:27px}.hero-visual{width:100%}.hero-image-frame{height:255px}.hero-photo{object-position:center 54%}.image-caption{left:12px;top:12px;font-size:7px;padding:7px 9px}.halloween-art{width:160px;right:0;bottom:0}.hero-story{min-height:73px;padding:10px 14px 10px 10px;gap:14px}.story-thumb{width:51px;height:51px}.hero-story small{font-size:7px}.hero-story strong{font-size:17px}.assurances .wrap{padding-block:21px}.assurances strong{font-size:12px}.assurances p{padding-left:17px}.assurances p:first-child,.assurances p:nth-child(3){padding-left:0}.section{padding-block:46px}.section-heading{margin-bottom:25px}.section-heading h2,h2{font-size:38px}.section-heading>p{max-width:100%;font-size:13px}.product-grid{gap:21px}.product{padding:18px 18px 10px}.product-number{font-size:45px;margin-bottom:15px}.product-image img{aspect-ratio:1.5}.product-title{display:flex;margin-top:16px;align-items:baseline}.product-title h3{font-size:26px}.product-title h3 span{font-size:11px}.product-use{font-size:9px;margin:0}.product>p{font-size:12px;min-height:0}.product dl{grid-template-columns:1fr 1fr;font-size:11px}.product dd{font-size:11px}.product dl div+div{padding-left:13px}.product>.line-link,.size-enquiry{display:inline-flex;width:48%;border:0;font-size:12px;gap:7px}.size-enquiry{justify-content:flex-end}.range-help{font-size:12px}.service-section{padding-block:43px}.service-grid{gap:27px 22px}.service-grid>a{padding-inline:0}.service-grid h3{font-size:23px;line-height:1.14}.service-grid p{font-size:12px}.service-link{font-size:12px}.videos .section-heading>p{font-size:13px}.video-grid{gap:22px}.video-card{grid-template-columns:117px 1fr;gap:21px}.video-image{height:188px}.video-caption h3{font-size:26px}.video-caption p{font-size:11px}.play{width:38px;height:38px;font-size:12px}.delivery-layout{gap:30px}.delivery figure img{height:335px}.delivery figcaption{font-size:10px}.steps p{font-size:13px}.depot-grid a{font-size:13px}.review-strip{padding-block:41px}.review-strip blockquote{font-size:27px}.contact h2{font-size:43px}.contact-layout>div>p:not(.eyebrow){font-size:13px}.contact-phone{font-size:37px}form{padding:23px 19px}.fields{grid-template-columns:1fr}.form-heading h3{font-size:29px}.size-buttons{gap:5px}.size-buttons button{font-size:11px;padding-inline:4px}.quote-choices legend{font-size:12px}.form-actions .button{min-width:0}.footer-grid a{font-size:12px}}
@media(max-width:360px){.wrap{padding-inline:17px}.logo{width:194px}h1{font-size:49px}.hero-actions{gap:13px}.hero-actions .line-link{font-size:11px}.hero-personal a{display:block}.hero-personal p{font-size:10px}.product{padding-inline:14px}.product-title h3{font-size:24px}.product-use{font-size:8px}.product>.line-link,.size-enquiry{font-size:11px}.video-card{grid-template-columns:100px 1fr;gap:16px}.video-caption h3{font-size:23px}}
.product-number{display:flex;align-items:center;justify-content:space-between;gap:10px}.product-number h3{font:inherit;margin:0;display:flex;align-items:baseline;gap:8px}.product-number h3 span{max-width:68px;font-size:8px;line-height:1.4}.product-number .product-use{font-size:9px;letter-spacing:0;max-width:80px;text-align:right;margin:0}.product>p{margin-top:19px}.videos>.wrap{display:grid;grid-template-columns:.85fr 2.15fr;gap:35px}.videos .section-heading{display:block;margin:0}.videos .section-heading h2{font-size:43px}.videos .section-heading>p{margin-top:25px;max-width:235px;font-size:13px;line-height:1.85}.videos .video-grid{gap:19px}.videos .video-image{height:auto;aspect-ratio:9/16}.video-caption h3{font-size:24px}.video-bottom{grid-column:1/-1;margin-top:2px}.video-image img{object-fit:cover}.service-grid>a{transition:transform .2s}.service-grid>a:hover{transform:translateY(-3px)}
@media(max-width:1100px){.videos>.wrap{grid-template-columns:1fr;gap:30px}.videos .section-heading{display:flex;align-items:end}.videos .section-heading>p{max-width:310px;margin:0}.videos .video-grid{max-width:800px;width:100%;margin:auto}.videos .video-image{height:350px;aspect-ratio:auto}.videos .video-image img{object-fit:contain}.video-caption h3{font-size:24px}}
@media(max-width:640px){.videos>.wrap{gap:25px}.videos .section-heading{display:block}.videos .section-heading h2{font-size:38px}.videos .section-heading>p{max-width:100%;margin-top:18px}.videos .video-grid{gap:22px}.videos .video-image{height:188px}.videos .video-caption h3{font-size:26px}.video-bottom{margin-top:0}.product-number h3 span{font-size:8px;max-width:80px}.product-number .product-use{max-width:100px;font-size:10px}.product>p{margin-top:17px}}
@media(max-width:360px){.videos .video-caption h3{font-size:23px}.product-number .product-use{font-size:9px}}
@media(max-width:640px){.depot-layout{grid-template-columns:1fr}.hero-personal{display:none}.hero-image-frame{height:225px}.hero-grid{gap:25px}.depot-grid{min-width:0}.depot-grid a{gap:10px}}
/* Plain labels and purposeful controls. Seasonal decoration is independent of branding. */
.eyebrow{font-size:13px!important;letter-spacing:0!important;text-transform:none;font-weight:500}.hero .eyebrow{display:block;margin-bottom:22px;color:#d8dfcf}.button{justify-content:center;gap:0;font-size:14px;min-width:145px;padding-inline:25px}.line-link{justify-content:flex-start;gap:0;font-weight:500}.hero-actions{gap:27px}.hero-actions .button{font-size:14px}.hero-actions .line-link{font-size:13px}.hero-personal{margin-top:25px}.hero-personal p{font-size:12px}.hero-personal a{font-size:13px}.hero-story small{font-size:11px;letter-spacing:0;margin-bottom:4px}.hero-story strong{font-size:17px;letter-spacing:-.015em}.hero-story{gap:15px}.product-number h3 span{font-size:9px;letter-spacing:0}.product-number .product-use{font-size:11px}.product>.line-link{font-weight:500;text-decoration:underline;text-underline-offset:4px}.size-enquiry{font-weight:600;justify-content:flex-end}.product-image:focus-visible{outline-offset:3px}.service-grid h3{margin-top:0;font-size:24px}.service-link{justify-content:flex-start;font-weight:600}.video-caption>span{font-size:12px;letter-spacing:0}.video-caption p{justify-content:flex-start;font-size:13px;text-decoration:underline;text-underline-offset:4px}.depot-grid a{font-size:14px;justify-content:flex-start}.depot-grid a:hover{text-decoration:underline;text-underline-offset:4px}.contact .line-link{text-decoration:underline;text-underline-offset:4px;border:0}.mobile-contact{justify-content:center}.footer-grid h3{text-transform:none;letter-spacing:0;font-size:14px}.halloween-off .seasonal{display:none!important}.season-web{position:absolute;left:0;top:0;width:120px;height:120px;color:#e1d3ac;opacity:.22;pointer-events:none}.season-bats{position:absolute;right:15px;top:13px;width:160px;height:80px;color:#142b21;z-index:1;pointer-events:none}.halloween-art{width:285px;z-index:2}.hero-image-frame{border-bottom:3px solid #bb874f}.halloween-off .hero-image-frame{border-bottom-color:transparent}.season-note{color:#e9b876;font-size:12px;margin:-10px 0 21px;font-weight:400}.form-heading{position:relative}.quote-ghost{position:absolute;right:2px;top:-93px;width:69px;height:80px;transform:rotate(9deg);pointer-events:none}.contact form{margin-top:18px}.gold{background:#ecc184}.gold:hover{background:#f3d3a3}.halloween-off .gold{background:var(--gold)}.hero-story{background:#cbd0ba}.contact{border-top:3px solid #b17f4d}.halloween-off .contact{border-top-color:transparent}.mobile-contact{background:#ecc184}.halloween-off .mobile-contact{background:var(--gold)}
@media(max-width:1100px){.hero-actions{gap:20px}.hero-actions .button{font-size:13px;min-width:0;padding-inline:20px}.hero .eyebrow{font-size:12px!important}.hero-story strong{font-size:16px}.halloween-art{width:240px}.season-bats{width:130px}.product-number .product-use{font-size:10px}.service-grid h3{font-size:23px}}
@media(max-width:800px){.hero-actions{gap:12px}.hero-actions .button{font-size:12px;padding-inline:17px}.hero-actions .line-link{font-size:12px}.hero-story small{font-size:10px}.hero-story strong{font-size:14px}.hero .eyebrow{font-size:11px!important}.season-note{font-size:11px}.halloween-art{width:200px}.season-web{width:80px;height:80px}.service-grid h3{font-size:24px}}
@media(max-width:640px){.hero-grid{padding-top:28px}.hero .eyebrow{font-size:12px!important;line-height:1.6;margin-bottom:20px;max-width:270px}.hero-actions{gap:22px}.hero-actions .button{font-size:13px;padding-inline:18px;min-height:50px}.hero-actions .line-link{font-size:13px}.season-note{font-size:12px;margin:-8px 0 20px}.hero-description{font-size:13px}.hero-story strong{font-size:16px}.hero-story small{font-size:11px}.halloween-art{width:190px}.season-bats{width:110px;height:60px;top:5px;right:7px}.season-web{width:66px;height:66px;opacity:.17}.product-number .product-use{font-size:10px}.product>.line-link,.size-enquiry{font-size:12px}.service-grid h3{font-size:22px}.video-caption>span{font-size:11px}.video-caption p{font-size:12px}.quote-ghost{width:58px;height:67px;top:-77px;right:-3px}.form-heading h3{font-size:28px}.contact form{margin-top:24px}.eyebrow{font-size:12px!important}.videos .section-heading h2{font-size:36px}.depot-grid a{font-size:13px}}
@media(max-width:360px){.hero-actions{gap:17px}.hero-actions .button{font-size:12px;padding-inline:15px}.hero-actions .line-link{font-size:12px}.product-number .product-use{font-size:9px}.product>.line-link,.size-enquiry{font-size:11px}}

/* A consistent type scale, control hierarchy and spacing system for v10. */
.roseberry-home {
  --sans: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --serif: Georgia, "Times New Roman", serif;
  --control-radius: 6px;
}
.roseberry-home { font-family: var(--sans); font-size: 15px; line-height: 1.65; }
.wrap { max-width: 1360px; padding-inline: 56px; }
h1, h2, h3, p { text-wrap: pretty; }
h1 { font-family: var(--sans); font-size: clamp(55px, 5.25vw, 74px); font-weight: 650; letter-spacing: -.055em; line-height: 1.06; }
h1 em { font-size: .86em; letter-spacing: -.045em; line-height: 1.12; margin-top: 12px; }
h2, .section-heading h2, .videos .section-heading h2 { font-size: clamp(35px, 3.3vw, 46px); letter-spacing: -.035em; line-height: 1.14; }
.eyebrow { font-size: 13px !important; line-height: 1.5; margin-bottom: 15px; font-weight: 500; }
.section { padding-block: 80px; }
.section-heading { align-items: end; gap: 48px; margin-bottom: 34px; }
.section-heading > p { font-size: 15px; line-height: 1.75; max-width: 355px; }
.masthead { min-height: 108px; gap: 30px; }
.logo { width: 254px; }
.brand-note { font-size: 13px; line-height: 1.65; padding-left: 26px; }
.header-phone { font-size: 22px; letter-spacing: -.015em; font-variant-numeric: tabular-nums; }
.header-phone small { font-size: 12px; letter-spacing: 0; text-transform: none; }
.navigation { font-size: 14px; gap: 27px; min-height: 54px; }
.navigation a { padding-block: 16px; }
.navigation a[aria-current]:after { bottom: 10px; }
/* Filled actions, outlined alternatives, then underlined reading links. */
.button, .hero-actions .button {
  min-height: 52px; min-width: 0; padding: 13px 24px;
  font-family: var(--sans); font-size: 14px; font-weight: 600;
  line-height: 1.4; letter-spacing: -.01em; border-radius: var(--control-radius);
  border: 1px solid transparent; justify-content: center;
  transition: background-color .16s, border-color .16s, color .16s;
}
.button:active { transform: translateY(1px); }
.gold { border-color: #efd0a2; background: #ecc184; color: #173424; }
.gold:hover { background: #f3d3a3; border-color: #f3d3a3; }
.halloween-off .gold { background: var(--gold); border-color: #e4ce99; }
.halloween-off .gold:hover { background: #e8d199; }
.secondary { border-color: #8b9a7e !important; color: #ebe9d9; background: transparent; }
.secondary:hover { background: #2c5039; border-color: #c6cfb6 !important; }
.dark { background: #214c33; color: #f1eedf; border-color: #214c33; }
.dark:hover { background: #143a24; border-color: #143a24; }
.outline { background: transparent; color: #24452d; border-color: #95a58b; }
.outline:hover { background: #e2e7d7; border-color: #557248; }
button:focus-visible, a:focus-visible { outline: 3px solid #bc8740; outline-offset: 4px; }
.hero a:focus-visible, header a:focus-visible, .contact a:focus-visible { outline-color: #f0c886; }
.hero-grid { gap: 54px; padding-block: 44px 48px; }
.hero-content { max-width: 535px; }
.hero .eyebrow { color: #cbd7c4; font-size: 13px !important; margin-bottom: 25px; }
.hero-description { font-size: 16px; line-height: 1.75; max-width: 440px; }
.hero-actions { gap: 14px; margin-top: 29px; }
.hero-personal { margin-top: 25px; }
.hero-personal p, .hero-personal a { font-size: 13px; line-height: 1.7; }
.hero-personal strong { font-weight: 600; }
.hero-image-frame { height: 447px; border-radius: 5px 5px 0 0; }
.hero-story { min-height: 90px; border-radius: 0 0 5px 5px; padding: 14px; gap: 16px; }
.hero-story small { font-size: 12px; color: #516148; }
.hero-story strong { display: block; font-size: 17px; font-weight: 600; line-height: 1.35; }
.story-thumb { border-radius: 3px; }
.assurances .wrap { padding-block: 24px; }
.assurances strong { font-size: 15px; font-weight: 550; line-height: 1.5; }
.assurances span, .assurances a { font-size: 12px; line-height: 1.6; }
.product-grid { gap: 24px; align-items: stretch; }
.product { display: flex; flex-direction: column; padding: 22px; border-radius: 6px; }
.product-number { margin-bottom: 20px; }
.product-number h3 { font-size: 48px; letter-spacing: -.055em; font-weight: 550; gap: 9px; }
.product-number h3 span { font-size: 10px; line-height: 1.35; max-width: 70px; }
.product-number .product-use { font-size: 11px; max-width: 90px; line-height: 1.45; }
.product-image { border-radius: 3px; }
.product-image img { aspect-ratio: 1.27; }
.product > p { font-size: 14px; line-height: 1.6; min-height: 45px; margin: 19px 0 13px; }
.product dl { margin-bottom: 20px; padding-block: 15px; gap: 9px; font-size: 13px; font-variant-numeric: tabular-nums; }
.product dd { font-weight: 500; }
.product-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: auto; }
.product-actions .button { font-size: 13px; min-height: 46px; padding: 12px 8px; width: auto; text-decoration: none; }
.range-help { margin-top: 28px; padding-top: 23px; font-size: 14px; }
.range-help p, .range-help a { font-size: 14px; }
.service-section { padding-block: 68px; }
.service-grid { gap: 0; }
.service-grid h3 { font-size: 25px; line-height: 1.2; font-weight: 600; letter-spacing: -.025em; margin-bottom: 15px; }
.service-grid p { font-size: 14px; line-height: 1.75; margin-bottom: 22px; }
.service-link { font-size: 14px; min-height: 44px; align-items: center; }
.service-grid > a:hover { transform: none; }
.videos > .wrap { grid-template-columns: .9fr 2.1fr; gap: 38px; }
.videos .section-heading > p { font-size: 15px; line-height: 1.75; max-width: 250px; }
.videos .video-grid { gap: 20px; }
.video-image { border-radius: 4px; }
.video-caption { padding-top: 19px; }
.video-caption > span { font-size: 12px; }
.video-caption h3 { font-size: 25px; line-height: 1.22; letter-spacing: -.025em; margin: 10px 0 17px; }
.video-caption p { font-size: 13px; }
.play { width: 47px; height: 47px; border-width: 0; }
.video-bottom { margin-top: 4px; padding-top: 22px; }
.video-bottom p, .video-bottom a { font-size: 14px; }
.delivery-layout { gap: 64px; }
.delivery figure { border-radius: 5px; overflow: hidden; }
.section-intro, .steps p { font-size: 15px; line-height: 1.75; }
.steps { margin-block: 27px; }
.steps li { padding-block: 18px; }
.steps h3 { font-size: 16px; font-weight: 600; }
.steps li > span { font-size: 12px; padding-top: 3px; }
.depot-layout > div > p:not(.eyebrow) { font-size: 15px; line-height: 1.75; }
.depot-grid a { font-size: 14px; min-height: 48px; align-items: center; }
.review-strip { padding-block: 57px; }
.review-strip blockquote { font-size: 31px; letter-spacing: -.025em; line-height: 1.4; }
.review-strip p:last-child { font-size: 13px; }
.contact-layout { grid-template-columns: .9fr 1.1fr; gap: 62px; }
.contact h2 { font-size: 47px; line-height: 1.13; letter-spacing: -.035em; }
.contact-layout > div > p:not(.eyebrow) { font-size: 15px; }
.contact-phone { font-family: var(--sans); font-size: 34px; font-weight: 500; letter-spacing: -.025em; font-variant-numeric: tabular-nums; }
.contact-email, .contact .line-link { font-size: 14px; }
.contact .address { font-size: 14px !important; line-height: 1.75; }
form { border-radius: 7px; padding: 32px; }
.form-heading h3 { font-family: var(--sans); font-size: 27px; line-height: 1.25; font-weight: 600; letter-spacing: -.03em; }
.form-heading p { font-size: 14px; line-height: 1.6; }
.quote-choices { margin-bottom: 26px; }
.quote-choices legend, .fields label { font-size: 14px; font-weight: 500; }
.size-buttons { gap: 8px; }
.size-buttons button { min-height: 46px; border-radius: 5px; font-size: 13px; padding: 10px 5px; }
.size-buttons button:hover { border-color: #4c6b40; }
.fields { gap: 20px; }
.fields small { font-size: 12px; font-weight: 400; }
.fields input, .fields textarea { border-radius: 4px; min-height: 48px; margin-top: 8px; padding: 11px 12px; font-size: 16px; border-color: #a2b097; }
.fields input::placeholder { font-size: 13px; }
.fields input:focus, .fields textarea:focus { border-color: #3c663b; outline: 2px solid #638454; outline-offset: 2px; }
.fields textarea { min-height: 126px; }
.form-actions { gap: 20px; margin-top: 25px; }
.form-actions .button { min-width: 170px; }
.form-actions small, .form-note { font-size: 12px; }
.form-note { line-height: 1.6; }
.footer-grid { gap: 40px; }
.footer-grid h3 { font-weight: 600; font-size: 14px; }
.footer-grid a, .footer-grid p { font-size: 13px; line-height: 1.8; }
.footer-grid > div:not(.footer-brand) > a { min-height: 28px; }
.footer-bottom { font-size: 11px; }
.mobile-contact { font-size: 14px; font-weight: 600; }
@media(max-width:1100px) {
  .wrap { padding-inline: 34px; }
  .brand-note { display: none; }
  .navigation { gap: 23px; font-size: 13px; }
  .hero-grid { gap: 32px; }
  h1 { font-size: 59px; }
  .hero-description { font-size: 15px; }
  .hero-actions .button { padding-inline: 18px; font-size: 13px; }
  .product { padding: 18px; }
  .product-grid { gap: 18px; }
  .product-number h3 { font-size: 43px; }
  .product-number .product-use { font-size: 10px; }
  .product dl { font-size: 12px; }
  .product-actions { gap: 7px; }
  .product-actions .button { font-size: 12px; }
  .videos > .wrap { grid-template-columns: 1fr; }
  .videos .section-heading > p { max-width: 330px; }
  .delivery-layout, .contact-layout { gap: 38px; }
  .contact h2 { font-size: 42px; }
  .contact-phone { font-size: 29px; }
  .size-buttons { gap: 6px; }
  .size-buttons button { font-size: 12px; }
}
@media(max-width:800px) {
  .wrap { padding-inline: 24px; }
  .logo { width: 225px; }
  .navigation { gap: 20px; }
  .navigation a { font-size: 12px; }
  .hero-grid { gap: 26px; padding-block: 36px; }
  h1 { font-size: 48px; }
  .hero .eyebrow { font-size: 12px !important; }
  .hero-actions { gap: 10px; }
  .hero-actions .button { padding-inline: 14px; font-size: 12px; }
  .hero-image-frame { height: 435px; }
  .hero-story strong { font-size: 15px; }
  .hero-story small { font-size: 11px; }
  .hero-personal p, .hero-personal a { font-size: 12px; }
  .assurances strong { font-size: 13px; }
  .assurances span, .assurances a { font-size: 11px; }
  .section { padding-block: 62px; }
  .section-heading { gap: 28px; }
  .section-heading > p { max-width: 275px; font-size: 14px; }
  .product { padding: 14px; }
  .product-number { flex-wrap: wrap; gap: 8px; margin-bottom: 15px; }
  .product-number .product-use { max-width: none; font-size: 11px; text-align: left; width: 100%; }
  .product > p { font-size: 13px; min-height: 62px; }
  .product-actions { grid-template-columns: 1fr; }
  .product dl div { display: block; }
  .range-help { align-items: start; }
  .range-help div { flex-wrap: wrap; gap: 10px; }
  .service-grid { gap: 30px; }
  .service-grid h3 { font-size: 24px; }
  .contact-layout { grid-template-columns: 1fr; }
  .contact-phone { font-size: 34px; }
  .contact-layout > div { max-width: 550px; }
  .contact h2 br { display: none; }
  .size-buttons button { font-size: 14px; }
  .footer-grid { gap: 28px; }
}
@media(max-width:640px) {
  .wrap { padding-inline: 21px; }
  .masthead { min-height: 91px; }
  .logo { width: 209px; }
  .menu-button { font-size: 13px; border-radius: 5px; }
  .navigation { gap: 0 20px; }
  .navigation a { font-size: 14px; }
  .hero-grid { padding-block: 30px 26px; gap: 27px; }
  .hero-content { max-width: none; }
  h1 { font-size: 53px; line-height: 1.04; margin-bottom: 23px; }
  h1 em { font-size: .83em; line-height: 1.1; letter-spacing: -.045em; margin-top: 10px; }
  .hero .eyebrow { margin-bottom: 22px; font-size: 13px !important; }
  .hero-description { font-size: 15px; line-height: 1.7; }
  .hero-actions { display: grid; grid-template-columns: 1.2fr 1fr; gap: 10px; margin-top: 25px; }
  .hero-actions .button { padding-inline: 10px; font-size: 13px; min-height: 52px; }
  .hero-image-frame { height: 237px; }
  .hero-story { padding: 12px; min-height: 79px; gap: 13px; }
  .hero-story strong { font-size: 16px; }
  .hero-story small { font-size: 11px; }
  .assurances .wrap { padding-block: 22px; row-gap: 18px; }
  .assurances strong { font-size: 13px; }
  .assurances span, .assurances a { font-size: 11px; }
  .section { padding-block: 48px; }
  h2, .section-heading h2, .videos .section-heading h2 { font-size: 35px; line-height: 1.15; letter-spacing: -.03em; }
  .section-heading { margin-bottom: 27px; }
  .section-heading > p { font-size: 14px; max-width: 100%; line-height: 1.7; }
  .eyebrow { font-size: 12px !important; }
  .product-grid { gap: 23px; }
  .product { padding: 19px; }
  .product-number { flex-wrap: nowrap; margin-bottom: 18px; }
  .product-number h3 { font-size: 46px; }
  .product-number .product-use { width: auto; font-size: 11px; max-width: 90px; text-align: right; }
  .product-image img { aspect-ratio: 1.5; }
  .product > p { min-height: 0; font-size: 14px; margin-top: 18px; }
  .product dl { font-size: 12px; padding-block: 14px; margin-bottom: 18px; }
  .product dd { font-size: 12px; }
  .product-actions { grid-template-columns: 1fr 1fr; gap: 10px; }
  .product-actions .button { font-size: 13px; min-height: 46px; }
  .range-help p, .range-help a { font-size: 13px; }
  .service-section { padding-block: 48px; }
  .service-grid { grid-template-columns: 1fr; gap: 0; }
  .service-grid > a { padding: 22px 0 !important; border-top: 1px solid #a9b69c !important; }
  .service-grid h3 { font-size: 24px; margin-bottom: 10px; max-width: none; }
  .service-grid p { font-size: 14px; margin-bottom: 12px; }
  .service-link { font-size: 14px; border: 0; min-height: 40px; padding: 0; text-decoration: underline; text-underline-offset: 4px; }
  .videos > .wrap { gap: 28px; }
  .videos .section-heading > p { font-size: 14px; max-width: 100%; }
  .videos .video-caption h3 { font-size: 24px; line-height: 1.22; }
  .video-caption p { font-size: 13px; }
  .video-bottom p, .video-bottom a { font-size: 14px; }
  .delivery-layout { gap: 31px; }
  .section-intro, .steps p { font-size: 14px; }
  .steps h3 { font-size: 15px; }
  .delivery .button { width: 100%; }
  .depot-layout > div > p:not(.eyebrow) { font-size: 14px; }
  .depot-grid a { font-size: 14px; }
  .review-strip { padding-block: 44px; }
  .review-strip blockquote { font-size: 26px; line-height: 1.38; }
  .review-strip p:last-child { font-size: 12px; }
  .contact h2 { font-size: 37px; line-height: 1.15; }
  .contact-layout > div > p:not(.eyebrow) { font-size: 14px; }
  .contact-phone { font-size: 32px; }
  .contact-email, .contact .line-link { font-size: 14px; }
  form { padding: 24px 20px; }
  .form-heading h3 { font-size: 25px; }
  .form-heading p { font-size: 14px; }
  .quote-choices legend { font-size: 13px; }
  .size-buttons button { font-size: 12px; min-height: 46px; }
  .size-buttons { grid-template-columns: 1fr 1fr 1fr 1.4fr; gap: 5px; }
  .fields { gap: 19px; }
  .fields label { font-size: 14px; }
  .form-actions { flex-wrap: wrap; gap: 12px; }
  .form-actions .button { width: 100%; flex: 1 0 100%; }
  .form-note { font-size: 12px; }
  .footer-grid { gap: 31px 23px; }
  .footer-grid a, .footer-grid p { font-size: 13px; }
  .footer-grid > div:not(.footer-brand) > a { min-height: 36px; }
  .footer-bottom { font-size: 11px; }
}
@media(max-width:360px) {
  .wrap { padding-inline: 17px; }
  .logo { width: 193px; }
  h1 { font-size: 49px; }
  .hero-actions .button { font-size: 12px; }
  .hero-description { font-size: 14px; }
  .product { padding: 16px; }
  .product-number .product-use { font-size: 10px; }
  .product-actions .button { font-size: 12px; }
  .videos .video-caption h3 { font-size: 22px; }
  .size-buttons button { font-size: 11px; }
  form { padding-inline: 17px; }
}
@media(prefers-reduced-motion:reduce) {
  .button:active { transform: none; }
}
/* Keep interactive boundaries distinct from the surrounding muted surfaces. */
.outline { border-color: #63765a; }
.fields input, .fields textarea, .size-buttons button { border-color: #75856b; }
.size-buttons button[aria-pressed=true] { border-color: var(--forest); }

.footer-depots { display:flex; flex-wrap:wrap; gap:10px 24px; padding-top:32px; font-size:13px; }
.footer-depots a:hover { text-decoration:underline; }
.form-error { color:#952c22; }
.button:disabled { opacity:.65; cursor:wait; }
@media(max-width:640px){.mobile-contact{right:88px;border-radius:0 6px 0 0}.roseberry-home{padding-bottom:62px}}


/* Recent Trustpilot reviews */
.recent-reviews { padding-block: 64px; background: var(--stone); }
.recent-reviews-heading { display: flex; align-items: baseline; justify-content: space-between; gap: 16px 40px; flex-wrap: wrap; margin-bottom: 28px; }
.recent-reviews-heading p { margin: 0; }
.recent-reviews-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; list-style: none; margin: 0 0 24px; padding: 0; }
.recent-reviews-grid li { display: flex; flex-direction: column; padding: 24px; background: #f3f1e6; border: 1px solid var(--line); border-radius: var(--control-radius); }
.review-stars { color: #00793a; font-size: 18px; letter-spacing: .12em; line-height: 1; }
.recent-reviews-grid blockquote { margin: 16px 0 20px; font-size: 17px; line-height: 1.55; }
.recent-reviews-grid li p { margin: auto 0 0; font-size: 14px; }
.recent-reviews-grid li p span { display: block; color: var(--muted); font-size: 13px; }
@media(max-width:800px){.recent-reviews{padding-block:46px}.recent-reviews-grid{grid-template-columns:1fr;gap:14px}.recent-reviews-grid li{padding:20px}}

</style>
