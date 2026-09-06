<template>
  <section class="home-services section-padding" aria-labelledby="services-title">
    <div class="container-custom">
      <div class="services-heading">
        <div><h2 id="services-title">Container services</h2></div>
        <p>Sales, hire, conversions and self storage.</p>
      </div>
      <div class="services-grid">
        <NuxtLink v-for="service in services" :key="service.link" :to="service.link" class="service">
          <div class="service-title"><h3>{{ service.title }}</h3></div>
          <p>{{ service.description }}</p>
          <span class="service-link">{{ service.action }} <span aria-hidden="true">→</span></span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
<script setup lang="ts">
const services = [
  { title: 'Buy a container', description: 'New and used containers in 10ft, 20ft and 40ft sizes, delivered to your site.', action: 'View containers for sale', link: '/container-sales', image: '/container-20ft.jpg', alt: '20ft shipping container' },
  { title: 'Hire a container', description: 'Short and long-term container hire for sites, projects and business storage.', action: 'Find out about hire', link: '/container-hire', image: '/container-10ft.jpg', alt: 'Compact container available for hire' },
  { title: 'Container conversions', description: 'Offices, shops and catering units, converted around your plans.', action: 'View conversions', link: '/container-conversions', image: '/container-conversion-full.jpg', alt: 'Shipping container converted into business premises' },
  { title: 'Self storage', description: 'Secure self storage in Teesside, with drive-up access and flexible rental.', action: 'View self storage', link: '/self-storage', image: '/container-40ft.jpg', alt: 'Storage container' },
]
</script>
<style scoped>
.home-services {
  background:#fff;
}

.eyebrow {
  font-size:11px;
  font-weight:700;
  letter-spacing:.16em;
  text-transform:uppercase;
  color:#627266;
  margin-bottom:14px;
}

.services-heading {
  display:flex;
  justify-content:space-between;
  align-items:end;
  gap:30px;
  margin-bottom:36px;
}

.services-heading h2 {
  font-size:clamp(28px,3vw,38px);
  font-weight:600;
  letter-spacing:-.035em;
  color:#183b2b;
}

.services-heading>p {
  font-size:14px;
  line-height:1.8;
  color:#647168;
}

.services-grid {
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));
  gap:24px;
}

.service {
  display:flex;
  flex-direction:column;
}

.service-image {
  overflow:hidden;
  border-radius:3px;
  background:#eef0ed;
}

.service img {
  width:100%;
  height:190px;
  object-fit:cover;
  transition:transform .25s;
}

.service:hover img {
  transform:scale(1.025);
}

.service-title {
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:8px;
  margin:21px 0 11px;
  color:#183b2b;
}

.service h3 {
  font-size:20px;
  font-weight:600;
  letter-spacing:-.025em;
}

.service-title>span {
  font-size:22px;
}

.service>p {
  font-size:14px;
  line-height:1.8;
  color:#647168;
  flex:1;
}

.service-link {
  font-size:12px;
  font-weight:600;
  color:#183b2b;
  margin-top:22px;
  border-top:1px solid #dfe5df;
  padding-top:16px;
  display:flex;
  justify-content:space-between;
}

.service:focus-visible {
  outline:3px solid #95742b;
  outline-offset:7px;
}

@media(max-width:1023px) {
  .services-grid {
    grid-template-columns:repeat(2,minmax(0,1fr));
    gap:32px 24px;
  }
}

@media(max-width:639px) {
  .services-heading {
    display:block;
  }
  .services-heading>p {
    margin-top:16px;
  }
  .services-grid {
    grid-template-columns:1fr;
  }
  .service img {
    height:220px;
  }
}

@media(prefers-reduced-motion:reduce) {
  .service img {
    transition:none;
  }
  .service:hover img {
    transform:none;
  }
}

</style>
