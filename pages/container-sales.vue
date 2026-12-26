<template>
  <div v-if="route.path === '/container-sales'" class="sales-page refined-page">
    <Header />
    <main>
      <!-- Hero Section -->
      <section class="sales-hero relative text-white overflow-hidden">
        <FestiveSnow />
        <div class="sales-hero-image absolute inset-0">
          <img src="/container-20ft.jpg" alt="Buy shipping containers for sale across the UK" class="w-full h-full object-cover" fetchpriority="high" />
          <div class="sales-hero-overlay absolute inset-0"></div>
        </div>

        <div class="container-custom relative z-10 py-12 md:py-24">
          <div class="max-w-3xl">
            <div class="sales-hero-eyebrow text-xs font-semibold mb-6">
              Direct from Port · Nationwide Delivery
            </div>
            <h1 class="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
              Shipping Containers<br><span class="hero-gold-text">For Sale Across the UK</span>
            </h1>
            <p class="sales-hero-description text-base sm:text-lg leading-relaxed mb-8 max-w-2xl">
              10ft, 20ft and 40ft containers in 1-trip new condition or quality used grades. Fast delivery from {{ DEPOT_COUNT }} UK depots. Same-day response guaranteed.
            </p>
            <div class="flex flex-col sm:flex-row gap-4 mb-12">
              <a href="#containers" class="btn-primary">
                View All Containers
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
              </a>
              <a href="tel:07793251550" class="inline-flex items-center justify-center gap-2 border-2 border-white/40 hover:border-white text-white font-semibold py-3 px-8 rounded-lg transition-all duration-200 hover:bg-white/10">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                Call 07793 251550
              </a>
            </div>
            <div class="grid grid-cols-4 gap-4 max-w-lg border-t border-amber-500/20 pt-8">
              <div class="text-center">
                <div class="text-2xl font-bold hero-gold-text">1,000+</div>
                <div class="text-xs text-amber-300/70 mt-1 uppercase tracking-wide">Sold</div>
              </div>
              <div class="text-center border-x border-white/10">
                <div class="text-2xl font-bold hero-gold-text">{{ DEPOT_COUNT }}</div>
                <div class="text-xs text-amber-300/70 mt-1 uppercase tracking-wide">UK Depots</div>
              </div>
              <div class="text-center border-r border-white/10">
                <div class="text-2xl font-bold hero-gold-text">1-Trip</div>
                <div class="text-xs text-amber-300/70 mt-1 uppercase tracking-wide">New Stock</div>
              </div>
              <div class="text-center">
                <div class="text-2xl font-bold hero-gold-text">{{ TRUSTPILOT_RATING.ratingValue }}★</div>
                <div class="text-xs text-amber-300/70 mt-1 uppercase tracking-wide">Trustpilot</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Trust bar -->
      <div class="sales-trust">
        <div class="container-custom">
          <div class="sales-trust-grid">
            <div v-for="t in trustBar" :key="t.label" class="flex items-center gap-2 py-3 text-sm">
              <svg class="w-4 h-4 text-amber-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" v-html="t.icon" />
              <span class="font-medium">{{ t.label }}</span>
            </div>
          </div>
        </div>
      </div>

      <nav class="sales-jump" aria-label="Container sales sections">
        <div class="container-custom">
          <a href="#containers">Container sizes</a>
          <a href="#grades">Condition guide</a>
          <a href="#pricing">Pricing</a>
          <a href="#depots">UK depots</a>
          <a href="#delivery">Delivery</a>
        </div>
      </nav>

      <!-- Container Sizes -->
      <section id="containers" class="section-padding bg-gray-50">
        <div class="container-custom">
          <div class="sales-section-heading mb-10">
            <div class="inline-flex items-center gap-2 text-amber-600 font-semibold text-sm uppercase tracking-widest mb-3">
              Our Stock
            </div>
            <h2 class="heading-lg text-gray-900 mb-4">Containers Available Now</h2>
            <p class="text-xl text-gray-500 max-w-2xl mx-auto">New 1-trip and quality used stock across all sizes. Delivered direct from our {{ DEPOT_COUNT }} UK depots, with a same-day response on all enquiries.</p>
          </div>

          <!-- Main Size Cards -->
          <div class="sales-size-list space-y-8 mb-16">

            <!-- 10ft Container -->
            <div class="sales-size-card bg-white overflow-hidden">
              <div class="grid grid-cols-1 lg:grid-cols-2">
                <div class="sales-size-photo relative overflow-hidden">
                  <img loading="lazy" src="/container-10ft-new.jpg" alt="10ft Shipping Container" class="w-full h-full object-cover" />
                  <div class="absolute inset-0 bg-gradient-to-r from-primary-950/40 to-transparent lg:from-transparent lg:to-primary-950/20"></div>
                </div>
                <div class="sales-size-content flex flex-col justify-center">
                  <div class="sales-size-heading">
                    <h3 class="text-3xl font-bold text-gray-900">10ft Container</h3>
                    <span class="text-gray-400 font-medium text-sm">Compact</span>
                  </div>
                  <p class="text-gray-500 mb-6">Suitable where space is tight, including driveways, gardens and small yards. Ideal for tool storage, garden use or small workshop conversions. Available used (Grade A/B) or in new 1-trip condition.</p>
                  <div class="sales-specs grid grid-cols-3 text-center text-sm">
                    <div><div class="font-bold text-gray-900">10' × 8'</div><div class="text-gray-500 text-xs mt-0.5">Footprint</div></div>
                    <div class="border-x border-gray-200"><div class="font-bold text-gray-900">8'6"</div><div class="text-gray-500 text-xs mt-0.5">Height</div></div>
                    <div><div class="font-bold text-gray-900">~560 ft³</div><div class="text-gray-500 text-xs mt-0.5">Capacity</div></div>
                  </div>
                  <div class="flex flex-col gap-3">
                    <div class="sales-condition-actions">
                      <button @click="openEnquiry('10ft Container (Used)')" class="flex-1 py-3 px-4 border-2 border-primary-700 text-primary-700 font-semibold rounded-xl hover:bg-primary-700 hover:text-white transition-all duration-200 text-sm">
                        Enquire about used
                      </button>
                      <button @click="openEnquiry('10ft Container (1-Trip New)')" class="flex-1 py-3 px-4 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-xl transition-all duration-200 text-sm">
                        Enquire about 1-trip
                      </button>
                    </div>
                    <NuxtLink to="/container-sales/10ft-containers" class="text-center text-sm text-primary-700 font-semibold hover:text-primary-900 transition-colors">
                      View full 10ft container details →
                    </NuxtLink>
                  </div>
                </div>
              </div>
            </div>

            <!-- 20ft Container -->
            <div class="sales-size-card bg-white overflow-hidden">
              <div class="grid grid-cols-1 lg:grid-cols-2">
                <div class="sales-size-content flex flex-col justify-center order-2 lg:order-1">
                  <div class="sales-size-heading">
                    <h3 class="text-3xl font-bold text-gray-900">20ft Container</h3>
                    <span class="text-gray-400 font-medium text-sm">Most Popular</span>
                  </div>
                  <p class="text-gray-500 mb-6">The industry standard, holding the equivalent of a 3-bedroom home. Used by businesses, builders and homeowners across the UK for secure on-site storage. Available used or 1-trip new.</p>
                  <div class="sales-specs grid grid-cols-3 text-center text-sm">
                    <div><div class="font-bold text-gray-900">20' × 8'</div><div class="text-gray-500 text-xs mt-0.5">Footprint</div></div>
                    <div class="border-x border-gray-200"><div class="font-bold text-gray-900">8'6"</div><div class="text-gray-500 text-xs mt-0.5">Height</div></div>
                    <div><div class="font-bold text-gray-900">1,360 ft³</div><div class="text-gray-500 text-xs mt-0.5">Capacity</div></div>
                  </div>
                  <div class="flex flex-col gap-3">
                    <div class="sales-condition-actions">
                      <button @click="openEnquiry('20ft Container (Used)')" class="flex-1 py-3 px-4 border-2 border-primary-700 text-primary-700 font-semibold rounded-xl hover:bg-primary-700 hover:text-white transition-all duration-200 text-sm">
                        Enquire about used
                      </button>
                      <button @click="openEnquiry('20ft Container (1-Trip New)')" class="flex-1 py-3 px-4 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-xl transition-all duration-200 text-sm">
                        Enquire about 1-trip
                      </button>
                    </div>
                    <NuxtLink to="/container-sales/20ft-containers" class="text-center text-sm text-primary-700 font-semibold hover:text-primary-900 transition-colors">
                      View full 20ft container details →
                    </NuxtLink>
                  </div>
                </div>
                <div class="sales-size-photo relative overflow-hidden order-1 lg:order-2">
                  <img loading="lazy" src="/container-20ft-new.jpg" alt="20ft Shipping Container" class="w-full h-full object-cover" />
                  <div class="absolute inset-0 bg-gradient-to-l from-primary-950/40 to-transparent lg:from-transparent lg:to-primary-950/10"></div>
                  <div class="absolute top-4 right-4 flex gap-2">
                    <span class="bg-primary-600 text-white text-xs font-bold px-3 py-1.5 rounded-full">Most Popular</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- 40ft Container -->
            <div class="sales-size-card bg-white overflow-hidden">
              <div class="grid grid-cols-1 lg:grid-cols-2">
                <div class="sales-size-photo relative overflow-hidden">
                  <img loading="lazy" src="/container-40ft-new.jpg" alt="40ft Shipping Container" class="w-full h-full object-cover" />
                  <div class="absolute inset-0 bg-gradient-to-r from-primary-950/40 to-transparent lg:from-transparent lg:to-primary-950/20"></div>
                </div>
                <div class="sales-size-content flex flex-col justify-center">
                  <div class="sales-size-heading">
                    <h3 class="text-3xl font-bold text-gray-900">40ft Container</h3>
                    <span class="text-gray-400 font-medium text-sm">Maximum Capacity</span>
                  </div>
                  <p class="text-gray-500 mb-6">Our largest standard size, with capacity for large-scale storage, industrial use or container conversions. Standard and Hi-Cube (9'6" height) options are available new or used.</p>
                  <div class="sales-specs grid grid-cols-3 text-center text-sm">
                    <div><div class="font-bold text-gray-900">40' × 8'</div><div class="text-gray-500 text-xs mt-0.5">Footprint</div></div>
                    <div class="border-x border-gray-200"><div class="font-bold text-gray-900">8'6" / 9'6"</div><div class="text-gray-500 text-xs mt-0.5">Std / Hi-Cube</div></div>
                    <div><div class="font-bold text-gray-900">2,720 ft³</div><div class="text-gray-500 text-xs mt-0.5">Capacity</div></div>
                  </div>
                  <div class="flex flex-col gap-3">
                    <div class="sales-condition-actions">
                      <button @click="openEnquiry('40ft Container (Used)')" class="flex-1 py-3 px-4 border-2 border-primary-700 text-primary-700 font-semibold rounded-xl hover:bg-primary-700 hover:text-white transition-all duration-200 text-sm">
                        Enquire about used
                      </button>
                      <button @click="openEnquiry('40ft Container (1-Trip New)')" class="flex-1 py-3 px-4 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-xl transition-all duration-200 text-sm">
                        Enquire about 1-trip
                      </button>
                    </div>
                    <NuxtLink to="/container-sales/40ft-containers" class="text-center text-sm text-primary-700 font-semibold hover:text-primary-900 transition-colors">
                      View full 40ft container details →
                    </NuxtLink>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="sales-section-heading mb-8">
            <h2 class="heading-md">Specialist containers</h2>
            <p class="text-gray-600 mt-3">Extra access, more headroom or a space made for your business.</p>
          </div>
          <!-- Specialty Containers -->
          <div class="sales-specialties grid grid-cols-1 lg:grid-cols-3 gap-6">
            <!-- Side Opening -->
            <div class="sales-specialty bg-white overflow-hidden">
              <div class="relative h-52 overflow-hidden">
                <img loading="lazy" src="/container-side-opening.jpg" alt="Side Opening Container" class="w-full h-full object-cover" />
                <div class="absolute inset-0 bg-gradient-to-t from-primary-950/70 via-transparent to-transparent"></div>
              </div>
              <div class="p-6">
                <h3 class="text-xl font-bold text-gray-900 mb-2">Side Opening Container</h3>
                <p class="text-gray-500 text-sm mb-4">Full-length side doors for unobstructed access. Ideal for loading wide or heavy items, retail pop-ups, and event use.</p>
                <ul class="space-y-1.5 text-gray-600 text-sm mb-5">
                  <li class="flex items-center gap-2"><svg class="w-4 h-4 text-amber-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>Available in 20ft &amp; 40ft</li>
                  <li class="flex items-center gap-2"><svg class="w-4 h-4 text-amber-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>Full-length side panel doors</li>
                  <li class="flex items-center gap-2"><svg class="w-4 h-4 text-amber-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>Watertight &amp; secure when closed</li>
                </ul>
                <button @click="openEnquiry('Side Opening Container')" class="btn-primary w-full text-sm py-2.5">Enquire Now</button>
              </div>
            </div>

            <!-- Hi-Cube -->
            <div class="sales-specialty bg-white overflow-hidden">
              <div class="relative h-52 overflow-hidden">
                <img loading="lazy" src="/container-40ft-new.jpg" alt="Hi-Cube Container" class="w-full h-full object-cover" />
                <div class="absolute inset-0 bg-gradient-to-t from-primary-950/70 via-transparent to-transparent"></div>
              </div>
              <div class="p-6">
                <h3 class="text-xl font-bold text-gray-900 mb-2">Hi-Cube Container</h3>
                <p class="text-gray-500 text-sm mb-4">One foot of extra headroom over standard containers, suitable for conversion projects, bulky items or anyone needing more usable interior space.</p>
                <ul class="space-y-1.5 text-gray-600 text-sm mb-5">
                  <li class="flex items-center gap-2"><svg class="w-4 h-4 text-amber-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>9'6" internal height</li>
                  <li class="flex items-center gap-2"><svg class="w-4 h-4 text-amber-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>Available in 20ft &amp; 40ft</li>
                  <li class="flex items-center gap-2"><svg class="w-4 h-4 text-amber-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>Ideal for offices &amp; conversions</li>
                </ul>
                <button @click="openEnquiry('Hi-Cube Container')" class="btn-primary w-full text-sm py-2.5">Enquire Now</button>
              </div>
            </div>

            <!-- Container Conversions -->
            <div class="sales-specialty bg-white overflow-hidden">
              <div class="relative h-52 overflow-hidden">
                <img loading="lazy" src="/container-conversion-full.jpg" alt="Container Conversion" class="w-full h-full object-cover" />
                <div class="absolute inset-0 bg-gradient-to-t from-primary-950/70 via-transparent to-transparent"></div>
              </div>
              <div class="p-6">
                <h3 class="text-xl font-bold text-gray-900 mb-2">Container Conversions</h3>
                <p class="text-gray-500 text-sm mb-4">Fully converted containers for garden offices, workshops, retail units and more. Available as a basic shell or fully fitted and ready to use.</p>
                <ul class="space-y-1.5 text-gray-600 text-sm mb-5">
                  <li class="flex items-center gap-2"><svg class="w-4 h-4 text-amber-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>Basic partial or fully fitted</li>
                  <li class="flex items-center gap-2"><svg class="w-4 h-4 text-amber-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>Electrics, insulation &amp; cladding</li>
                  <li class="flex items-center gap-2"><svg class="w-4 h-4 text-amber-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>Bespoke to your specification</li>
                </ul>
                <NuxtLink to="/container-conversions" class="btn-primary w-full text-sm py-2.5 flex items-center justify-center gap-2">View Conversions <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg></NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Container Grades Explained -->
      <section id="grades" class="sales-grades section-padding text-white">
        <div class="container-custom">
          <div class="text-center mb-12">
            <div class="inline-flex items-center gap-2 text-amber-400 font-semibold text-sm uppercase tracking-widest mb-3">
              Condition Guide
            </div>
            <h2 class="heading-lg text-white mb-4">Understanding Container Grades</h2>
            <p class="text-gray-400 text-lg max-w-2xl mx-auto">Not sure what condition to choose? Here's our straightforward guide to every grade we sell.</p>
          </div>
          <div class="sales-grade-grid grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div class="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-8">
              <div class="flex items-center gap-3 mb-4">
                <div class="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                </div>
                <h3 class="text-xl font-bold text-white">1-Trip New</h3>
              </div>
              <p class="text-gray-300 text-sm leading-relaxed mb-4">A 1-trip container has carried cargo once from the manufacturer. It usually has less wear than a used container and is often chosen for offices and conversions.</p>
              <div class="text-amber-300 text-xs font-semibold uppercase tracking-wide">Common uses: Conversions and long-term storage</div>
            </div>
            <div class="bg-white/5 border border-white/10 rounded-2xl p-8">
              <div class="flex items-center gap-3 mb-4">
                <div class="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                </div>
                <h3 class="text-xl font-bold text-white">Grade A Used</h3>
              </div>
              <p class="text-gray-300 text-sm leading-relaxed mb-4">Structurally sound, watertight, and wind-tight with only minor surface wear. Serviced and inspected before sale. Less visible wear than Grade B stock.</p>
              <div class="text-gray-400 text-xs font-semibold uppercase tracking-wide">Common uses: Business and site storage</div>
            </div>
            <div class="bg-white/5 border border-white/10 rounded-2xl p-8">
              <div class="flex items-center gap-3 mb-4">
                <div class="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>
                </div>
                <h3 class="text-xl font-bold text-white">Grade B Used</h3>
              </div>
              <p class="text-gray-300 text-sm leading-relaxed mb-4">Fully functional and watertight with more visible surface wear. Dents, surface rust and faded paintwork are normal. Each unit is structurally sound and checked before despatch. This is our most cost-effective option.</p>
              <div class="text-gray-400 text-xs font-semibold uppercase tracking-wide">Common uses: Site and temporary storage</div>
            </div>
          </div>
          <div class="text-center mt-10">
            <p class="text-gray-400 text-sm">Not sure which grade is right for you? <button @click="openEnquiry('Container Grade Advice')" class="text-amber-400 hover:text-amber-300 underline underline-offset-2 transition-colors">Ask us for advice</button> and we'll recommend the best option for your use case.</p>
          </div>
        </div>
      </section>

      <!-- Price guide -->
      <section id="pricing" class="sales-pricing section-padding bg-white border-t border-gray-100">
        <div class="container-custom max-w-3xl text-center">
          <h2 class="heading-md text-gray-900 mb-4">How Much Does a Shipping Container Cost?</h2>
          <p class="text-gray-600 leading-relaxed mb-6">
            Prices vary by size, condition and delivery location. 20ft low-grade used containers start from £950 + VAT, 10ft refurbished from £1,650 + VAT, and 40ft used from £1,450 + VAT. New 1-trip containers start from £1,950 + VAT.
          </p>
          <NuxtLink to="/guides/shipping-container-prices-uk" class="inline-flex items-center gap-2 text-primary-700 font-semibold hover:text-primary-900 transition-colors">
            Read our full UK container price guide
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
          </NuxtLink>
        </div>
      </section>

      <DepotLinksSection id="depots" class="sales-depots" />

      <ContainerSalesFaq class="sales-faq"
        :faqs="containerSalesFaqs"
        title="Shipping Container Sales FAQs"
        subtitle="Everything you need to know before buying a container."
      />

      <!-- Delivery Calculator -->
      <section id="delivery" class="sales-delivery section-padding bg-gray-50">
        <div class="container-custom">
          <div class="max-w-3xl mx-auto">
            <DeliveryCalculator />
          </div>
        </div>
      </section>

      <!-- Why Choose Us -->
      <section class="sales-reasons section-padding bg-white">
        <div class="container-custom">
          <div class="sales-section-heading mb-10">
            <div class="inline-flex items-center gap-2 text-amber-600 font-semibold text-sm uppercase tracking-widest mb-3">
              Why Roseberry
            </div>
            <h2 class="heading-lg text-gray-900 mb-4">Buying from Roseberry</h2>
            <p class="text-xl text-gray-500 max-w-2xl mx-auto">We supply new and used containers to businesses and homeowners across the UK.</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div v-for="reason in whyUs" :key="reason.title" class="bg-gray-50 rounded-2xl p-8 hover:bg-primary-50 hover:border-primary-100 border border-transparent transition-all duration-300 group">
              <div class="w-14 h-14 bg-primary-900 group-hover:bg-primary-700 rounded-2xl flex items-center justify-center mb-5 transition-colors duration-300">
                <svg class="w-7 h-7 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" v-html="reason.icon" />
              </div>
              <h3 class="text-lg font-bold text-gray-900 mb-2">{{ reason.title }}</h3>
              <p class="text-gray-500 text-sm leading-relaxed">{{ reason.body }}</p>
            </div>
          </div>
        </div>
      </section>

      <section class="sales-final section-padding">
        <div class="container-custom">
          <div>

            <h2 class="heading-lg mb-4">Get a container quote</h2>
            <p>Tell us the size, condition and delivery location.<br>We’ll send you a quote for the container and delivery.</p>
          </div>
          <div class="sales-final-actions">
            <button @click="openEnquiry('Shipping Container')" class="btn-primary">Get a container quote</button>
            <a href="tel:07793251550">Or call 07793 251550</a>
          </div>
        </div>
      </section>
    </main>
    <Footer />

    <!-- Enquiry Modal -->
    <Teleport to="body">
      <div
        v-if="enquiryOpen"
        class="sales-modal fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60"
        @click.self="enquiryOpen = false"
      >
        <div class="sales-modal-panel bg-white w-full max-w-lg relative">
          <button
            @click="enquiryOpen = false"
            class="absolute top-3 right-3 p-2 text-gray-600 hover:text-gray-900 transition-colors"
            aria-label="Close"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <h3 class="text-2xl font-bold text-gray-900 mb-1 pr-10">Container Enquiry</h3>
          <p class="text-gray-500 mb-6 text-sm">Interested in a <strong>{{ enquirySubject }}</strong>? Fill in your details and we'll be in touch.</p>

          <form @submit.prevent="submitEnquiry" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Name *</label>
              <input v-model="enquiryForm.name" type="text" required placeholder="Your name"
                class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Email *</label>
              <input v-model="enquiryForm.email" type="email" required placeholder="your@email.com"
                class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <input v-model="enquiryForm.phone" type="tel" placeholder="Your phone number"
                class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea v-model="enquiryForm.message" rows="3" placeholder="Any additional details (location, timeframe, condition preference...)"
                class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"></textarea>
            </div>

            <button type="submit" :disabled="enquirySubmitting" class="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed">
              <span v-if="!enquirySubmitting">Send Enquiry</span>
              <span v-else>Sending...</span>
            </button>

            <p v-if="enquiryMessage" :class="enquirySuccess ? 'text-primary-600' : 'text-red-600'" class="text-sm text-center">
              {{ enquiryMessage }}
            </p>
          </form>
        </div>
      </div>
    </Teleport>
  </div>
  <NuxtPage v-else />
</template>

<script setup lang="ts">
import { containerSalesFaqs, faqPageSchema, localBusinessProvider, TRUSTPILOT_RATING } from '~/utils/container-sales-seo'
import { DEPOT_COUNT } from '~/utils/depots'
import { trackEvent } from '~/utils/trackEvent'

const route = useRoute()

useHead(() => route.path === '/container-sales' ? ({
  title: 'Buy Shipping Containers UK | New & Used 10ft, 20ft, 40ft | Roseberry',
  meta: [
    { name: 'description', content: `Buy new 1-trip and quality used 10ft, 20ft and 40ft shipping containers from Roseberry Containers. 20ft from £950 + VAT, ${DEPOT_COUNT} UK depots, nationwide delivery. Get a free quote today.` },
    { property: 'og:title', content: 'Buy Shipping Containers UK | Roseberry Containers' },
    { property: 'og:description', content: 'Buy new 1-trip and quality used 10ft, 20ft and 40ft shipping containers with nationwide UK delivery and transparent pricing.' },
    { property: 'og:url', content: 'https://www.roseberrycontainers.com/container-sales' },
    { property: 'og:image', content: 'https://www.roseberrycontainers.com/container-20ft-new.jpg' },
    { property: 'og:type', content: 'website' },
    { property: 'og:locale', content: 'en_GB' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'Buy Shipping Containers UK | Roseberry Containers' },
    { name: 'twitter:description', content: 'New 1-trip and quality used shipping containers. 10ft, 20ft, 40ft sizes. Nationwide delivery.' },
    { name: 'twitter:image', content: 'https://www.roseberrycontainers.com/container-20ft-new.jpg' },
  ],
  link: [
    { rel: 'canonical', href: 'https://www.roseberrycontainers.com/container-sales' }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Shipping Container Sales',
        description: 'Buy new 1-trip and quality used 10ft, 20ft and 40ft shipping containers with nationwide delivery across the UK.',
        provider: localBusinessProvider(),
        areaServed: { '@type': 'Country', name: 'United Kingdom' },
        url: 'https://www.roseberrycontainers.com/container-sales',
        serviceType: 'Shipping Container Sales',
        offers: [
          { '@type': 'Offer', name: '10ft Shipping Container', url: 'https://www.roseberrycontainers.com/container-sales/10ft-containers', description: 'New 1-trip and used 10ft containers for sale with UK delivery.' },
          { '@type': 'Offer', name: '20ft Shipping Container', url: 'https://www.roseberrycontainers.com/container-sales/20ft-containers', description: 'New 1-trip and used 20ft containers for sale with UK delivery.' },
          { '@type': 'Offer', name: '40ft Shipping Container', url: 'https://www.roseberrycontainers.com/container-sales/40ft-containers', description: 'New 1-trip and used 40ft containers for sale with UK delivery.' },
        ],
      })
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(faqPageSchema(containerSalesFaqs)),
    },
  ]
}) : {})

const config = useRuntimeConfig()
const clientId = config.public.clientId

const trustBar = [
  { label: 'Direct from Port', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7h18M3 12h18M3 17h18"/>' },
  { label: 'All Sizes In Stock', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>' },
  { label: `${DEPOT_COUNT} UK Depots`, icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>' },
  { label: 'Same-Day Response', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>' },
  { label: 'Nationwide Delivery', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1"/>' },
]

const whyUs = [
  {
    title: 'Container inspections',
    body: 'We inspect new and used containers before despatch.',
    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>',
  },
  {
    title: 'Itemised quotes',
    body: 'Your quote sets out the container price, delivery, placement and VAT.',
    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>',
  },
  {
    title: 'Site delivery',
    body: 'Our drivers are experienced with narrow lanes, sloped ground and tight yards. We place the container where you need it.',
    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1"/>',
  },
  {
    title: 'Advice on size and condition',
    body: 'Tell us what you need to store and how much space you have. We can advise on size and condition.',
    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>',
  },
  {
    title: 'Steel construction',
    body: 'Containers are built from corten steel. Condition and maintenance affect how long a used container will last.',
    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064"/>',
  },
  {
    title: 'Storage and conversions',
    body: 'Use a container for storage or have it converted into an office, workshop or retail unit.',
    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4"/>',
  },
]

const enquiryOpen = ref(false)
const enquirySubject = ref('')
const enquirySubmitting = ref(false)
const enquiryMessage = ref('')
const enquirySuccess = ref(false)

const enquiryForm = ref({ name: '', email: '', phone: '', message: '' })

const openEnquiry = (subject: string) => {
  enquirySubject.value = subject
  enquiryForm.value = { name: '', email: '', phone: '', message: '' }
  enquiryMessage.value = ''
  enquiryOpen.value = true
}

const submitEnquiry = async () => {
  enquirySubmitting.value = true
  enquiryMessage.value = ''

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: enquiryForm.value.name,
        email: enquiryForm.value.email,
        phone: enquiryForm.value.phone,
        subject: enquirySubject.value,
        message: enquiryForm.value.message || `Interested in purchasing a ${enquirySubject.value}.`,
        clientId,
      }),
    })

    const data = await res.json().catch(() => ({}))

    if (!res.ok) {
      throw new Error(String(data.message ?? data.statusMessage ?? data.error ?? 'Submission failed'))
    }

    trackEvent('Enquiry sent', { form: 'Container sales' })
    enquirySuccess.value = true
    enquiryMessage.value = "Thanks! We'll be in touch shortly."
    setTimeout(() => { enquiryOpen.value = false }, 2500)
  } catch (err: any) {
    enquirySuccess.value = false
    enquiryMessage.value = err.message ?? 'Something went wrong. Please call us directly.'
  } finally {
    enquirySubmitting.value = false
  }
}
</script>

<style scoped>
.sales-hero {
  background: #153e2c;
}
.sales-hero-image {
  display: none;
}
.sales-hero-overlay {
  background: rgba(12, 39, 27, 0.9);
}
.sales-hero-eyebrow {
  color: #dfc27b;
  letter-spacing: 0.08em;
  line-height: 1.7;
}
.sales-hero h1 {
  font-size: clamp(2rem, 7.8vw, 3.75rem);
  line-height: 1.12;
  letter-spacing: -0.035em;
}
.sales-hero-description {
  color: #d7e2da;
}
.sales-hero .hero-gold-text {
  background: none;
  color: #dfc27b;
  -webkit-text-fill-color: currentColor;
}
.sales-hero .text-amber-300\/70 {
  color: #d7e2da;
}
.sales-hero .btn-primary {
  background: #dfc27b;
  color: #183b2b;
  box-shadow: none;
  transform: none;
}
.sales-hero .btn-primary:hover {
  background: #edcf88;
}
.sales-hero a {
  border-radius: 4px;
}
.sales-hero a:focus-visible {
  outline: 3px solid #dfc27b;
  outline-offset: 5px;
}
#containers {
  scroll-margin-top: 80px;
}
@media (min-width: 768px) {
  .sales-hero-image {
    display: block;
  }
}

/* Keep the sales page styling local to this route. */
.sales-trust {
  background: #f1f3ee;
  color: #254533;
  border-bottom: 1px solid #dce3da;
}
.sales-trust-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0 24px;
  padding: 12px 0;
}
.sales-trust svg { color: #677b5d; }
.sales-jump { border-bottom: 1px solid #dce3da; background: white; }
.sales-jump > div { display: flex; flex-wrap: wrap; gap: 0 28px; }
.sales-jump a { padding: 18px 0; font-size: 13px; color: #254533; font-weight: 600; }
.sales-jump a:hover { text-decoration: underline; text-underline-offset: 5px; }
.sales-page :deep(section[id]) { scroll-margin-top: 80px; }
.sales-section-heading h2 { color: #183b2b; letter-spacing: -0.03em; }
.sales-section-heading > p { margin-left: 0; font-size: 17px; line-height: 1.7; }
.sales-size-card, .sales-specialty { border: 1px solid #dce3da; border-radius: 4px; }
.sales-size-photo { min-height: 360px; }
.sales-size-photo img { position: absolute; inset: 0; }
.sales-size-content { padding: 36px; }
.sales-size-content > p { color: #5b685f; line-height: 1.8; font-size: 15px; }
.sales-size-heading { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 16px; margin-bottom: 16px; }
.sales-size-heading h3 { color: #183b2b; font-size: 30px; letter-spacing: -0.03em; font-weight: 600; }
.sales-size-heading > span { color: #657365; }
.sales-specs { padding: 18px 0; margin-bottom: 24px; border-block: 1px solid #e0e5df; gap: 8px; }
.sales-condition-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.sales-condition-actions button { border-radius: 4px; min-height: 48px; }
.sales-condition-actions button:first-child { border: 1px solid #183b2b; color: #183b2b; }
.sales-condition-actions button:first-child:hover { background: #183b2b; color: white; }
.sales-condition-actions button:last-child { background: #dfc27b; color: #183b2b; }
.sales-condition-actions button:last-child:hover { background: #edcf88; }
.sales-stock-labels span { background: #f8faf5; color: #254533; border-radius: 3px; font-weight: 600; }
.sales-specialty { display: flex; flex-direction: column; }
.sales-specialty > .p-6 { display: flex; flex-direction: column; flex: 1; }
.sales-specialty p { color: #5b685f; line-height: 1.8; }
.sales-specialty .btn-primary { margin-top: auto; }
.sales-specialty .rounded-full { border-radius: 3px; background: #183b2b; }
.sales-page :deep(.btn-primary), .sales-modal .btn-primary {
  background: #183b2b;
  color: white;
  border-radius: 4px;
  box-shadow: none;
  transform: none;
  min-height: 48px;
}
.sales-page :deep(.btn-primary:hover), .sales-modal .btn-primary:hover { background: #28513b; }
.sales-page .sales-hero .btn-primary, .sales-final .btn-primary { background: #dfc27b; color: #183b2b; }
.sales-page .sales-hero .btn-primary:hover, .sales-final .btn-primary:hover { background: #edcf88; }
.sales-grades { background: #153e2c; }
.sales-grades .text-gray-400 { color: #c5d4ca; }
.sales-grade-grid > div { border-radius: 4px; padding: 28px; background: #ffffff05; border-color: #ffffff30; }
.sales-grade-grid > div:first-child { border-top: 3px solid #dfc27b; }
.sales-grade-grid .rounded-full { background: transparent; border-radius: 0; width: 24px; height: 24px; }
.sales-grade-grid .rounded-full svg { color: #dfc27b; }
.sales-grade-grid p { line-height: 1.8; }
.sales-grade-grid > div > div:last-child { text-transform: none; letter-spacing: normal; line-height: 1.8; border-top: 1px solid #ffffff20; padding-top: 16px; }
.sales-page :deep(.sales-depots .rounded-xl), .sales-page :deep(.sales-faq .rounded-2xl) { border-radius: 4px; box-shadow: none; }
.sales-page :deep(.sales-depots) { background: #f1f3ee; }
.sales-page :deep(.sales-faq summary) { color: #183b2b; line-height: 1.6; }
.sales-page :deep(.sales-faq .text-xl) { font-size: 17px; }
.sales-page :deep(.sales-delivery .shadow-lg) { border: 1px solid #dce3da; border-radius: 4px; box-shadow: none; }
.sales-page :deep(.sales-delivery input), .sales-page :deep(.sales-delivery select) { border-radius: 4px; min-width: 0; }
.sales-reasons .group { background: white; border-radius: 0; border-top: 1px solid #dce3da; padding: 24px 0; }
.sales-reasons .group > div { background: transparent; width: 32px; height: 32px; margin-bottom: 18px; }
.sales-reasons .group svg { color: #61745e; }
.sales-reasons .group p { color: #5b685f; }
.sales-final { background: #153e2c; color: white; }
.sales-final > div { display: flex; align-items: center; justify-content: space-between; gap: 32px; }
.sales-final h2 + p { color: #d7e2da; line-height: 1.8; }
.sales-final-actions { display: flex; flex-direction: column; gap: 20px; text-align: center; }
.sales-final-actions > a { color: #d7e2da; font-size: 14px; padding: 4px; }
.sales-modal-panel { border-radius: 6px; padding: 32px; max-height: calc(100dvh - 32px); overflow-y: auto; }
.sales-modal input, .sales-modal textarea { border-radius: 4px; font-size: 16px; }
.sales-page :deep(a:focus-visible), .sales-page :deep(button:focus-visible), .sales-page :deep(summary:focus-visible), .sales-modal button:focus-visible { outline: 3px solid #aa8736; outline-offset: 4px; }
@media (max-width: 1023px) {
  .sales-size-photo { min-height: 300px; }
  .sales-final > div { align-items: start; flex-direction: column; }
}
@media (max-width: 639px) {
  .sales-trust-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0 16px; }
  .sales-trust-grid > div { font-size: 11px; padding: 10px 0; }
  .sales-trust-grid > div:last-child { grid-column: 1 / -1; }
  .sales-jump > div { gap: 0 22px; }
  .sales-jump a { font-size: 12px; padding: 12px 0; }
  .sales-page :deep(.section-padding) { padding-block: 48px; }
  .sales-section-heading { margin-bottom: 28px; }
  .sales-page :deep(.heading-lg) { font-size: 28px; line-height: 1.2; letter-spacing: -0.03em; }
  .sales-section-heading > p { font-size: 16px; }
  .sales-size-photo { min-height: 230px; }
  .sales-size-content { padding: 22px 18px; }
  .sales-size-heading h3 { font-size: 26px; }
  .sales-size-heading > span { font-size: 12px; }
  .sales-size-content > p { font-size: 14px; }
  .sales-condition-actions { grid-template-columns: 1fr; gap: 10px; }
  .sales-size-content a { display: block; padding-block: 10px; line-height: 1.5; }
  .sales-grade-grid > div { padding: 24px; }
  .sales-page :deep(.sales-delivery .p-8) { padding: 24px 20px; }
  .sales-final-actions { width: 100%; }
  .sales-modal-panel { padding: 28px 20px; }
}
@media (prefers-reduced-motion: reduce) {
  .sales-page :deep(img) { transition: none; transform: none; }
}
.sales-page :deep(.uppercase) { text-transform: none; letter-spacing: normal; }
.sales-hero-eyebrow { letter-spacing: normal; }
</style>
