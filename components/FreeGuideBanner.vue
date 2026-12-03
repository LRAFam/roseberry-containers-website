<template>
  <section class="free-guide" aria-labelledby="free-guide-title">
    <div class="container-custom free-guide-inner">
      <div class="free-guide-copy">
        <p class="free-guide-label">Free guide</p>
        <h2 id="free-guide-title">How to find off-market land for container self-storage</h2>
        <p class="free-guide-text">Thinking of starting a self-storage business? Our free step-by-step guide covers finding, checking and securing land, with letter and phone scripts.</p>
      </div>
      <NuxtLink to="/guides/off-market-land-for-container-self-storage" class="free-guide-button">Read the free guide <span aria-hidden="true">→</span></NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.free-guide { background: #f6efdc; border-bottom: 1px solid #e6d9b4; color: #183b2b; }
.free-guide-inner { display: flex; align-items: center; justify-content: space-between; gap: 32px; padding-top: 26px; padding-bottom: 26px; }
.free-guide-label { font-size: 11px; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; color: #8a6a1f; margin-bottom: 8px; }
.free-guide h2 { font-size: clamp(19px, 2vw, 24px); font-weight: 600; letter-spacing: -.02em; line-height: 1.3; }
.free-guide-text { font-size: 14px; line-height: 1.7; color: #5b685f; margin-top: 6px; max-width: 640px; }
.free-guide-button { display: inline-flex; align-items: center; gap: 10px; flex-shrink: 0; min-height: 48px; padding: 14px 22px; border-radius: 3px; background: #153e2c; color: #fff; font-size: 14px; font-weight: 700; transition: background .2s; }
.free-guide-button:hover { background: #0e3021; }
.free-guide-button:focus-visible { outline: 3px solid #b79541; outline-offset: 4px; }
@media (max-width: 767px) {
  .free-guide-inner { flex-direction: column; align-items: stretch; gap: 18px; padding-top: 24px; padding-bottom: 24px; }
  .free-guide-button { justify-content: center; }
}
</style>
