<template>
  <svg v-if="festive" class="footer-snow" viewBox="0 0 1440 28" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 0H1440V10C1380 22 1330 12 1270 18C1200 25 1150 9 1080 15C1010 21 960 26 890 16C820 7 770 22 700 19C630 16 580 6 510 14C440 22 390 25 320 17C250 9 200 20 130 18C70 16 30 8 0 12Z" fill="#f8fafc" />
  </svg>
</template>

<script setup lang="ts">
const festive = useFestive()
</script>

<style scoped>
.footer-snow {
  display: block;
  width: 100%;
  height: 18px;
  margin-top: -1px;
  filter: drop-shadow(0 2px 2px rgba(0, 0, 0, 0.25));
}
</style>
