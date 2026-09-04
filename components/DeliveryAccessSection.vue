<template>
  <section class="section-padding bg-white">
    <div class="container-custom max-w-5xl">
      <div class="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p class="text-sm font-semibold uppercase tracking-widest text-amber-700 mb-3">Plan the delivery</p>
          <h2 class="heading-lg text-gray-900 mb-4">Site access near {{ locationName }}</h2>
          <p class="text-gray-600 leading-relaxed mb-5">
            Access requirements depend on the container and the vehicle assigned to the job. We confirm the safe working space before booking rather than relying on one clearance figure for every delivery.
          </p>
          <p v-if="routeSummary" class="text-gray-700 leading-relaxed mb-4"><strong>Common delivery routes:</strong> {{ routeSummary }}</p>
          <p v-if="accessSummary" class="text-gray-700 leading-relaxed"><strong>Local consideration:</strong> {{ accessSummary }}</p>
        </div>

        <div class="border-t border-gray-200 lg:border-l lg:border-t-0 lg:pl-10 pt-8 lg:pt-0">
          <h3 class="text-xl font-bold text-gray-900 mb-5">What to send with your enquiry</h3>
          <ul class="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            <li v-for="check in deliveryAccessChecks" :key="check.title" class="flex gap-3">
              <svg class="w-5 h-5 text-amber-600 flex-none mt-0.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" />
              </svg>
              <div>
                <h4 class="font-semibold text-gray-900">{{ check.title }}</h4>
                <p class="text-sm text-gray-600 leading-relaxed mt-1">{{ check.body }}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { deliveryAccessChecks } from '~/utils/container-product-data'

defineProps<{
  locationName: string
  routeSummary?: string
  accessSummary?: string
}>()
</script>
