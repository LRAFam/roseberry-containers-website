<template>
  <div class="size-page refined-page">
    <Header />
    <main>
      <section class="size-hero" aria-labelledby="size-title">
        <div class="container-custom">
          <nav class="size-breadcrumb" aria-label="Breadcrumb">
            <NuxtLink to="/container-sales">Container sales</NuxtLink>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{{ sizeLabel }} containers</span>
          </nav>
          <div class="size-hero-grid">
            <div>
              <p class="size-eyebrow">New and used · UK-wide delivery</p>
              <h1 id="size-title">{{ h1 }}</h1>
              <p class="size-description">{{ heroDescription }}</p>
              <div class="size-actions">
                <NuxtLink to="/contact" class="size-button">Get a free quote</NuxtLink>
                <a href="tel:07793251550" class="size-call">Call 07793 251550</a>
              </div>
              <a href="#specifications" class="size-spec-link">See dimensions and uses <span aria-hidden="true">↓</span></a>
            </div>
            <figure class="size-photo">
              <img :src="heroImage" :alt="`${sizeLabel} shipping container for sale`" fetchpriority="high" loading="eager">
            </figure>
          </div>
        </div>
      </section>

      <section id="specifications" class="size-specifications" aria-label="Container specifications">
        <dl class="container-custom size-spec-grid">
          <div v-for="spec in specs" :key="spec.label">
            <dt>{{ spec.label }}</dt>
            <dd>{{ spec.value }}</dd>
          </div>
        </dl>
      </section>

      <section class="size-overview section-padding">
        <div class="container-custom size-overview-grid">
          <div>

            <h2>About {{ sizeLabel }} shipping containers</h2>
            <div class="size-body">
              <p v-for="paragraph in bodyParagraphs" :key="paragraph">{{ paragraph }}</p>
            </div>
            <NuxtLink to="/guides/shipping-container-prices-uk" class="size-text-link">Read the UK container price guide <span aria-hidden="true">→</span></NuxtLink>
          </div>
          <aside class="size-uses" aria-labelledby="uses-title">

            <h3 id="uses-title">Popular uses</h3>
            <ul>
              <li v-for="useCase in useCases" :key="useCase">
                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d="m4 10 4 4 8-8" stroke="currentColor" stroke-width="1.5" /></svg>
                {{ useCase }}
              </li>
            </ul>
            <a href="tel:07793251550" class="size-text-link">Ask about this container</a>
          </aside>
        </div>
      </section>

      <section v-if="otherSizes.length" class="size-alternatives section-padding" aria-labelledby="other-sizes-title">
        <div class="container-custom">
          <div class="size-section-heading">
            <div><h2 id="other-sizes-title">Other container sizes</h2></div>
            <NuxtLink to="/container-sales" class="size-text-link">View all containers <span aria-hidden="true">→</span></NuxtLink>
          </div>
          <div class="size-alternative-grid">
            <NuxtLink v-for="size in otherSizes" :key="size.slug" :to="`/container-sales/${size.slug}`" class="size-alternative">

              <span><strong>{{ size.label }} containers</strong><span>{{ size.subtitle }}</span></span>

            </NuxtLink>
          </div>
        </div>
      </section>

      <ContainerSalesFaq
        class="size-faq"
        :faqs="faqs"
        :title="`${sizeLabel} container FAQs`"
        subtitle="What to know before you choose your container."
      />
      <DeliveryEvidenceSection class="size-delivery" />
      <DepotLinksSection
        class="size-depots"
        :title="`Buy ${sizeLabel} Containers from Your Nearest Depot`"
        :subtitle="`We deliver ${sizeLabel} shipping containers nationwide from ${DEPOT_COUNT} UK depot locations.`"
      />

      <section class="size-final section-padding">
        <div class="container-custom">
          <div>

            <h2>Get a {{ sizeLabel }} container quote</h2>
            <p>Tell us your delivery location and preferred condition.<br>We’ll put together a quote for you.</p>
          </div>
          <div class="size-final-actions">
            <NuxtLink to="/contact" class="size-button">Get a free quote</NuxtLink>
            <a href="tel:07793251550" class="size-call">Or call 07793 251550</a>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import type { ContainerFaq } from '~/utils/container-sales-seo'
import { DEPOT_COUNT } from '~/utils/depots'

defineProps<{
  sizeLabel: string
  slug: string
  h1: string
  heroDescription: string
  heroImage: string
  bodyParagraphs: string[]
  specs: { label: string; value: string }[]
  useCases: string[]
  faqs: ContainerFaq[]
  otherSizes: { slug: string; label: string; subtitle: string }[]
}>()
</script>

<style scoped>
.size-page { color: #183b2b; }
.size-hero, .size-final { background: #153e2c; color: white; }
.size-breadcrumb { display: flex; flex-wrap: wrap; gap: 12px; padding-top: 28px; font-size: 12px; color: #d7e2da; }
.size-breadcrumb a:hover { text-decoration: underline; }
.size-breadcrumb [aria-current] { color: #dfc27b; }
.size-hero-grid { display: grid; grid-template-columns: 1.05fr 1fr; gap: 56px; align-items: center; padding: 44px 0 64px; }
.size-eyebrow { font-size: 11px; font-weight: 600; letter-spacing: normal; color: #64745e; margin-bottom: 16px; line-height: 1.7; }
.size-hero .size-eyebrow, .size-final .size-eyebrow { color: #dfc27b; }
.size-hero h1 { font-size: clamp(36px, 4vw, 58px); line-height: 1.08; letter-spacing: -.04em; font-weight: 600; }
.size-description { color: #d7e2da; font-size: 17px; line-height: 1.8; margin-top: 24px; max-width: 520px; }
.size-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 16px 24px; margin-top: 28px; }
.size-button { display: inline-flex; align-items: center; justify-content: space-between; gap: 32px; min-height: 50px; padding: 14px 22px; border-radius: 4px; background: #dfc27b; color: #183b2b; font-size: 14px; font-weight: 600; transition: background .2s; }
.size-button:hover { background: #edcf88; }
.size-call { color: #e1e9e3; font-size: 14px; padding: 12px 0; }
.size-call:hover { text-decoration: underline; text-underline-offset: 5px; }
.size-spec-link { display: inline-flex; gap: 16px; color: #c6d7cb; font-size: 12px; margin-top: 26px; padding: 8px 0; }
.size-photo { min-width: 0; margin: 0; border-radius: 4px; overflow: hidden; }
.size-photo img { width: 100%; height: 390px; object-fit: cover; }
.size-photo figcaption { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 6px 16px; padding: 17px 20px; background: #0e3021; font-size: 12px; color: #d7e2da; }
.size-photo figcaption span:last-child { color: #dfc27b; }
.size-specifications { background: #f1f3ee; border-bottom: 1px solid #dce3da; scroll-margin-top: 80px; }
.size-spec-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); padding-top: 28px; padding-bottom: 28px; }
.size-spec-grid > div { padding: 0 28px; border-left: 1px solid #d4dcd1; }
.size-spec-grid > div:first-child { border: 0; padding-left: 0; }
.size-spec-grid dt { color: #64705e; font-size: 12px; margin-bottom: 8px; }
.size-spec-grid dd { font-size: clamp(17px, 2vw, 25px); font-weight: 600; letter-spacing: -.02em; }
.size-page h2 { font-size: clamp(27px, 3vw, 36px); font-weight: 600; letter-spacing: -.03em; line-height: 1.2; }
.size-overview-grid { display: grid; grid-template-columns: 1.15fr 1fr; gap: 72px; align-items: start; }
.size-body { margin-top: 24px; color: #5b685f; font-size: 15px; line-height: 1.85; }
.size-body p + p { margin-top: 18px; }
.size-text-link { display: inline-flex; align-items: center; gap: 20px; font-size: 13px; font-weight: 600; color: #183b2b; padding: 12px 0; line-height: 1.6; }
.size-text-link:hover { text-decoration: underline; text-underline-offset: 5px; }
.size-overview .size-text-link { margin-top: 20px; }
.size-uses { background: white; padding: 0 0 0 32px; border-left: 1px solid #dce3da; }
.size-uses h3 { font-size: 25px; font-weight: 600; letter-spacing: -.03em; }
.size-uses ul { margin-top: 20px; }
.size-uses li { display: flex; align-items: start; gap: 12px; border-bottom: 1px solid #dce3da; padding: 13px 0; font-size: 14px; line-height: 1.65; color: #52624f; }
.size-uses li svg { width: 18px; height: 18px; flex-shrink: 0; margin-top: 3px; }
.size-alternatives { background: #f1f3ee; }
.size-section-heading { display: flex; justify-content: space-between; align-items: end; gap: 24px; margin-bottom: 32px; }
.size-alternative-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; }
.size-alternative { display: flex; align-items: center; gap: 24px; padding: 22px 0; background: transparent; border-top: 1px solid #c8d2c4; }
.size-alternative:hover { border-color: #60765c; }
.size-alternative strong { display: block; font-size: 16px; font-weight: 600; }
.size-alternative strong + span { display: block; color: #64705e; font-size: 13px; margin-top: 5px; }
.size-page :deep(.size-faq .rounded-2xl), .size-page :deep(.size-depots .rounded-xl) { border-radius: 4px; box-shadow: none; }
.size-page :deep(.size-faq .text-xl) { font-size: 17px; line-height: 1.7; }
.size-page :deep(.size-faq summary) { color: #183b2b; line-height: 1.6; }
.size-page :deep(.size-delivery) { background: #153e2c; }
.size-page :deep(.size-delivery .text-gray-400) { color: #c6d7cb; }
.size-page :deep(.size-delivery video) { border-radius: 4px; }
.size-page :deep(.size-depots) { background: #f1f3ee; }
.size-final > div { display: flex; justify-content: space-between; align-items: center; gap: 36px; }
.size-final h2 + p { color: #d7e2da; line-height: 1.8; margin-top: 20px; font-size: 15px; }
.size-final-actions { display: flex; flex-direction: column; gap: 8px; text-align: center; flex-shrink: 0; }
.size-page :deep(a:focus-visible), .size-page :deep(button:focus-visible), .size-page :deep(summary:focus-visible) { outline: 3px solid #b79541; outline-offset: 4px; }
@media (max-width: 1023px) {
  .size-hero-grid { gap: 32px; }
  .size-photo img { height: 360px; }
  .size-overview-grid { gap: 36px; }
  .size-alternative { padding: 24px; gap: 16px; }
  .size-final > div { align-items: start; flex-direction: column; }
}
@media (max-width: 767px) {
  .size-hero-grid, .size-overview-grid { grid-template-columns: 1fr; }
  .size-hero-grid { padding-top: 32px; padding-bottom: 32px; }
  .size-hero h1 { font-size: clamp(34px, 8vw, 50px); }
  .size-description { font-size: 16px; margin-top: 20px; }
  .size-photo img { height: 280px; }
  .size-page :deep(.section-padding) { padding-block: 48px; }
  .size-spec-grid { padding-top: 22px; padding-bottom: 22px; }
  .size-spec-grid > div { padding: 0 12px; }
  .size-spec-grid dt { font-size: 10px; }
  .size-spec-grid dd { font-size: 16px; }
  .size-uses { padding: 0; border-left: 0; }
  .size-alternative-grid { grid-template-columns: 1fr; gap: 16px; }
  .size-section-heading { align-items: start; flex-direction: column; gap: 12px; }
  .size-final-actions { width: 100%; }
}
@media (max-width: 374px) {
  .size-spec-grid { grid-template-columns: 1fr; gap: 14px; }
  .size-spec-grid > div { display: flex; justify-content: space-between; gap: 16px; border: 0; padding: 0; }
  .size-spec-grid dt { font-size: 12px; margin: 0; }
  .size-actions { align-items: stretch; flex-direction: column; gap: 6px; }
  .size-call { text-align: center; }
}
@media (prefers-reduced-motion: reduce) {
  .size-button { transition: none; }
}

.size-page :deep(.size-faq .uppercase), .size-page :deep(.size-depots .uppercase), .size-page :deep(.size-delivery .uppercase) { text-transform: none; letter-spacing: normal; }
.size-page :deep(.size-faq .w-8.h-px), .size-page :deep(.size-depots .w-8.h-px) { display: none; }
</style>
