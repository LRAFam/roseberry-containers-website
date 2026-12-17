<template>
  <div v-if="festive" class="festive-card">
    <span class="star" aria-hidden="true">✦</span>
    <div>
      <p class="kicker">{{ FESTIVE.cardKicker }}</p>
      <p class="text">{{ FESTIVE.cardText }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { FESTIVE } from '~/utils/seasonal'
const festive = useFestive()
</script>

<style scoped>
.festive-card {
  position: absolute;
  left: 20px;
  bottom: 20px;
  max-width: 300px;
  display: flex;
  gap: 12px;
  align-items: flex-start;
  padding: 14px 16px;
  background: rgba(21, 62, 44, 0.88);
  backdrop-filter: blur(6px);
  border: 1px solid rgba(223, 194, 123, 0.5);
  border-radius: 6px;
  color: #fff;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
  animation: rise 0.6s ease-out both;
}
.star { color: #dfc27b; font-size: 18px; line-height: 1.2; }
.kicker {
  color: #dfc27b;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}
.text { font-size: 14px; line-height: 1.5; margin-top: 4px; color: #e6eee9; }

@keyframes rise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .festive-card { animation: none; } }
</style>
