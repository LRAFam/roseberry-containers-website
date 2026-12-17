<template>
  <div v-if="show" class="festive-banner" role="note">
    <div class="container-custom festive-inner">
      <span class="festive-star" aria-hidden="true">✦</span>
      <span>{{ FESTIVE.bannerText }}</span>
      <NuxtLink :to="FESTIVE.bannerLinkTo" class="festive-link">{{ FESTIVE.bannerLinkText }} <span aria-hidden="true">→</span></NuxtLink>
      <button type="button" class="festive-close" aria-label="Dismiss festive message" @click="dismiss">×</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { FESTIVE } from '~/utils/seasonal'

const festive = useFestive()
const dismissed = ref(false)
const key = `festive-banner-dismissed-${new Date().getFullYear()}`

onMounted(() => {
  try { dismissed.value = sessionStorage.getItem(key) === '1' } catch {}
})

const show = computed(() => festive.value && !dismissed.value)

function dismiss() {
  dismissed.value = true
  try { sessionStorage.setItem(key, '1') } catch {}
}
</script>

<style scoped>
.festive-banner {
  background: linear-gradient(90deg, #4a0b10, #6b0d14 50%, #4a0b10);
  color: #f5e6c4;
  font-size: 13px;
  border-bottom: 1px solid rgba(223, 194, 123, 0.35);
}

.festive-inner {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 36px;
  padding-top: 6px;
  padding-bottom: 6px;
  position: relative;
  text-align: center;
  flex-wrap: wrap;
  padding-right: 36px;
}

.festive-star { color: #dfc27b; }

.festive-link {
  color: #dfc27b;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
}
.festive-link:hover { color: #fff; }

.festive-close {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 18px;
  line-height: 1;
  color: #f5e6c4;
  opacity: 0.7;
  padding: 4px 6px;
}
.festive-close:hover { opacity: 1; }
</style>
