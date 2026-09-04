<template>
  <section class="section-padding bg-gray-50 border-y border-gray-200">
    <div class="container-custom max-w-5xl">
      <div class="max-w-3xl mb-8">
        <p class="text-sm font-semibold uppercase tracking-widest text-amber-700 mb-3">Starting prices</p>
        <h2 class="heading-lg text-gray-900 mb-3">Container prices near {{ locationName }}</h2>
        <p class="text-gray-600 leading-relaxed">
          These are published starting prices for the container only. Delivery from {{ depotLabel }} is quoted separately using your postcode, site access and placement requirements.
        </p>
      </div>

      <div class="overflow-x-auto bg-white border border-gray-200 rounded-xl">
        <table class="w-full min-w-[680px] text-left text-sm">
          <caption class="sr-only">Starting shipping container prices for {{ locationName }}</caption>
          <thead class="bg-primary-950 text-white">
            <tr>
              <th scope="col" class="px-5 py-4 font-semibold">Size</th>
              <th scope="col" class="px-5 py-4 font-semibold">Condition</th>
              <th scope="col" class="px-5 py-4 font-semibold">External size</th>
              <th scope="col" class="px-5 py-4 font-semibold">Starting price</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            <tr v-for="row in containerPriceRows" :key="`${row.size}-${row.condition}`">
              <th scope="row" class="px-5 py-4 font-semibold text-gray-900">
                <NuxtLink :to="row.link" class="text-amber-700 hover:text-amber-800 hover:underline">{{ row.size }}</NuxtLink>
              </th>
              <td class="px-5 py-4 text-gray-700">{{ row.condition }}</td>
              <td class="px-5 py-4 text-gray-600">{{ row.dimensions }}</td>
              <td class="px-5 py-4 font-semibold text-gray-900">{{ row.displayPrice }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="mt-5 flex flex-col gap-3 text-sm text-gray-600 sm:flex-row sm:items-center sm:justify-between">
        <p>Delivery usually adds £250–£700 + VAT. The exact cost depends on distance, access and lift requirements.</p>
        <NuxtLink to="/contact" class="font-semibold text-amber-700 hover:text-amber-800 hover:underline whitespace-nowrap">Get an exact quote</NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { containerPriceRows } from '~/utils/container-product-data'

const props = defineProps<{
  locationName: string
  depotName?: string
}>()

const depotLabel = computed(() => props.depotName ? `our ${props.depotName} depot` : `our ${props.locationName} depot`)
</script>
