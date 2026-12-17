<template>
  <section class="home-hero" aria-labelledby="hero-title">
    <FestiveSnow />
    <div class="container-custom hero-layout">
      <div class="hero-copy">
        <p class="home-eyebrow">Roseberry Containers · Nationwide supply</p>
        <h1 id="hero-title">Shipping containers<br><span>for sale and hire.</span></h1>
        <p class="hero-description">New and used containers in 10ft, 20ft and 40ft sizes. We supply and deliver across the UK, with conversions and self storage also available.</p>
        <div class="hero-actions">
          <NuxtLink to="#contact" class="home-button">Get a container quote</NuxtLink>
          <NuxtLink to="/container-sales" class="hero-secondary">View containers <span aria-hidden="true">→</span></NuxtLink>
        </div>
        <div class="hero-note"><span aria-hidden="true">✓</span> New and used containers <span aria-hidden="true">✓</span> UK-wide delivery</div>
      </div>
      <figure class="hero-photo">
        <img src="/images/hero-bg.jpg" alt="Rows of green shipping containers at a depot" width="1024" height="991" fetchpriority="high" loading="eager">
        <FestiveGreetingCard />
      </figure>
    </div>
    <div class="hero-foot"><div class="container-custom"><NuxtLink to="/container-sales/nationwide">Delivery from {{ DEPOT_COUNT }} UK depots</NuxtLink><a href="tel:07793251550">Call us <strong>07793 251550</strong></a></div></div>
  </section>
</template>
<script setup lang="ts">
import { DEPOT_COUNT } from '~/utils/depots'
</script>
<style scoped>
.home-hero {
  background:#153e2c;
  color:#fff;
  position:relative;
  overflow:hidden;
}

.hero-layout, .hero-foot { position:relative; z-index:2; }
.home-hero :deep(.festive-snow) { z-index:3; }

.hero-layout {
  display:grid;
  grid-template-columns:1.05fr 1fr;
  gap:64px;
  align-items:center;
  padding-top:64px;
  padding-bottom:64px;
}

.home-eyebrow {
  color:#d8bc74;
  font-size:11px;
  font-weight:600;
  letter-spacing:.16em;
  text-transform:uppercase;
  margin-bottom:26px;
}

h1 {
  font-size:clamp(42px,4.4vw,64px);
  line-height:1.06;
  letter-spacing:-.045em;
  font-weight:600;
}

h1 span {
  color:#dfc27b;
}

.hero-description {
  color:#d0ddd5;
  font-size:17px;
  line-height:1.8;
  max-width:440px;
  margin-top:25px;
}

.hero-actions {
  display:flex;
  align-items:center;
  gap:24px;
  margin-top:32px;
  flex-wrap:wrap;
}

.home-button {
  display:inline-flex;
  align-items:center;
  justify-content:space-between;
  gap:28px;
  background:#dfc27b;
  color:#183b2b;
  padding:16px 22px;
  font-weight:700;
  font-size:14px;
  border-radius:3px;
  transition:background .2s;
}

.home-button:hover {
  background:#edcf88;
}

.hero-secondary {
  font-size:14px;
  font-weight:600;
  padding:12px 0;
  border-bottom:1px solid #8aa293;
}

.hero-secondary span {
  margin-left:10px;
}

.hero-note {
  display:flex;
  gap:9px;
  flex-wrap:wrap;
  font-size:11px;
  color:#c2d2c8;
  margin-top:28px;
}

.hero-note span {
  color:#dfc27b;
}

.hero-note span:nth-child(2) {
  margin-left:10px;
}

.hero-photo {
  margin:0;
  position:relative;
  min-width:0;
}

.hero-photo img {
  width:100%;
  height:480px;
  object-fit:cover;
  border-radius:3px 3px 0 0;
}

.hero-photo figcaption {
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:16px;
  padding:19px 24px;
  background:#0e3021;
  font-size:14px;
  line-height:1.6;
}

.hero-photo figcaption>span {
  color:#c1d0c6;
}

.hero-photo strong {
  color:#fff;
  font-weight:500;
}

.hero-photo a {
  color:#dfc27b;
  font-size:12px;
  white-space:nowrap;
}

.hero-photo a span {
  margin-left:14px;
}

.hero-foot {
  border-top:1px solid #ffffff20;
}

.hero-foot>.container-custom {
  display:flex;
  justify-content:space-between;
  gap:20px;
  padding-top:18px;
  padding-bottom:18px;
  font-size:12px;
  color:#c1d0c6;
}

.hero-foot strong {
  color:white;
  margin-left:16px;
  font-weight:500;
}

a:focus-visible {
  outline:3px solid #f4d994;
  outline-offset:5px;
}

@media(max-width:1023px) {
  .hero-layout {
    gap:32px;
  }
  .hero-photo img {
    height:430px;
  }
}

@media(max-width:767px) {
  .hero-layout {
    grid-template-columns:1fr;
    padding-top:40px;
    padding-bottom:28px;
    gap:32px;
  }
  .home-eyebrow {
    font-size:10px;
    margin-bottom:22px;
  }
  h1 {
    font-size:clamp(40px,8.4vw,60px);
  }
  .hero-description {
    font-size:16px;
    margin-top:20px;
  }
  .hero-photo img {
    height:280px;
    object-position:center 60%;
  }
  .hero-photo figcaption {
    padding:14px 18px;
  }
  .hero-foot>.container-custom {
    flex-direction:column;
    gap:10px;
  }
  .hero-actions {
    gap:18px;
  }
  .hero-note {
    margin-top:22px;
  }
}

.home-eyebrow { text-transform: none; letter-spacing: normal; font-size: 13px; }
</style>
