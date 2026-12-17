<template>
  <div v-if="festive" class="festive-lights" aria-hidden="true">
    <span v-for="n in 64" :key="n" class="seg">
      <i :class="`bulb c${n % 3}`" :style="{ animationDelay: `${(n * 0.37) % 3}s` }" />
    </span>
  </div>
</template>

<script setup lang="ts">
const festive = useFestive()
</script>

<style scoped>
.festive-lights {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  height: 16px;
  display: flex;
  overflow: hidden;
  pointer-events: none;
}

.seg {
  position: relative;
  flex: 0 0 44px;
  height: 9px;
  border-bottom: 1px solid rgba(223, 194, 123, 0.55);
  border-radius: 0 0 50% 50%;
}

.bulb {
  position: absolute;
  left: 50%;
  top: 8px;
  width: 6px;
  height: 8px;
  margin-left: -3px;
  border-radius: 50% 50% 50% 50% / 40% 40% 60% 60%;
  animation: twinkle 3s ease-in-out infinite;
}
.c0 { background: #dfc27b; box-shadow: 0 0 6px rgba(223, 194, 123, 0.9); }
.c1 { background: #b3172a; box-shadow: 0 0 6px rgba(179, 23, 42, 0.9); }
.c2 { background: #fff6e0; box-shadow: 0 0 6px rgba(255, 246, 224, 0.9); }

@keyframes twinkle {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.45; }
}

@media (prefers-reduced-motion: reduce) {
  .bulb { animation: none; }
}
</style>
