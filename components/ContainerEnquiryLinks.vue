<template>
  <section class="buying-guidance" aria-labelledby="buying-guidance-heading">
    <div class="container-custom guidance-layout">
      <div>
        <h2 id="buying-guidance-heading">Choose the container before booking delivery</h2>
        <p>Compare dimensions and condition, then send us your delivery postcode. Published starting prices exclude VAT and delivery; availability is confirmed when we quote.</p>
        <NuxtLink to="/contact#enquire" class="quote-link">Ask for a delivered price <span aria-hidden="true">→</span></NuxtLink>
      </div>
      <nav aria-label="Container buying and hire information">
        <NuxtLink to="/container-sales"><strong>New and used containers</strong><span>Compare sizes, grades and starting prices</span></NuxtLink>
        <NuxtLink to="/container-hire"><strong>Container hire</strong><span>Check hire options for temporary storage</span></NuxtLink>
        <NuxtLink to="/container-conversions"><strong>Container conversions</strong><span>Discuss doors, windows and internal fittings</span></NuxtLink>
      </nav>
    </div>
  </section>
</template>

<style scoped>
.buying-guidance { padding: 44px 0; background: #f3f5f0; border-block: 1px solid #dce4d9; color: #173e2c; }
.guidance-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; }
h2 { font-size: 26px; font-weight: 650; line-height: 1.25; letter-spacing: -.025em; max-width: 440px; }
p { color: #52614d; line-height: 1.75; margin-top: 16px; }
.quote-link { display: inline-flex; gap: 24px; align-items: center; min-height: 48px; margin-top: 12px; font-weight: 600; text-decoration: underline; text-underline-offset: 5px; }
nav a { display: block; padding: 16px 0; border-bottom: 1px solid #cdd8c6; }
nav a:first-child { padding-top: 0; }
nav strong, nav span { display: block; }
nav span { color: #52614d; font-size: 14px; margin-top: 5px; }
a:hover strong { text-decoration: underline; text-underline-offset: 4px; }
a:focus-visible { outline: 2px solid #416b4a; outline-offset: 4px; }
@media(max-width: 767px) { .guidance-layout { grid-template-columns: 1fr; gap: 24px; } h2 { font-size: 24px; } }
</style>
