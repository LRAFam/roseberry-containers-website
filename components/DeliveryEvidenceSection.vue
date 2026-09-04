<template>
  <section class="section-padding bg-primary-950 text-white">
    <div class="container-custom max-w-5xl">
      <div class="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <p class="text-sm font-semibold uppercase tracking-widest text-amber-400 mb-3">Real delivery</p>
          <h2 class="heading-lg mb-4">See a crane-assisted container placement</h2>
          <p class="text-gray-300 leading-relaxed mb-6">
            This Roseberry Containers delivery shows a container being lifted from the vehicle and lowered onto prepared level ground. Your vehicle and lift plan are confirmed after we review your site access.
          </p>
          <figure class="border-l-2 border-amber-500 pl-5">
            <blockquote class="text-gray-200 leading-relaxed">“20ft container delivered with efficiency, great communication, great product as described.”</blockquote>
            <figcaption class="text-sm text-gray-400 mt-3">
              Angus Fletcher, verified Trustpilot review
              <a href="https://uk.trustpilot.com/review/roseberrycontainers.com" target="_blank" rel="noopener noreferrer" class="text-amber-400 hover:text-amber-300 hover:underline ml-1">Read reviews</a>
            </figcaption>
          </figure>
        </div>

        <div>
          <video
            class="w-full max-h-[560px] bg-black rounded-xl"
            controls
            playsinline
            preload="metadata"
            poster="/images/delivery/crane-placement-poster.jpg"
            aria-describedby="delivery-video-description"
          >
            <source src="/videos/hero.mp4" type="video/mp4">
            Your browser does not support embedded video.
          </video>
          <details class="mt-4 border-t border-white/20 pt-4 text-sm">
            <summary class="cursor-pointer font-semibold text-amber-400">Video description</summary>
            <p id="delivery-video-description" class="text-gray-300 leading-relaxed mt-3">
              There is no spoken narration. A crane-assisted delivery vehicle lifts a green shipping container, moves it over the prepared placement area and lowers it onto level ground.
            </p>
          </details>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { deliveryVideoSchema } from '~/utils/container-product-data'

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(deliveryVideoSchema()),
    },
  ],
})
</script>
