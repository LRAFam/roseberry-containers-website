<template>
  <canvas v-if="festive" ref="canvas" class="festive-snow" aria-hidden="true" />
</template>

<script setup lang="ts">
// Light, decorative snowfall. Skipped entirely for reduced-motion users.
// tone="light" gives soft green flakes for cream/light backgrounds.
const props = defineProps<{ tone?: 'dark' | 'light' }>()
const festive = useFestive()
const canvas = ref<HTMLCanvasElement | null>(null)
let frame = 0
let stop = () => {}

function start(el: HTMLCanvasElement) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const ctx = el.getContext('2d')
  if (!ctx) return

  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  let w = 0, h = 0
  const resize = () => {
    w = el.clientWidth; h = el.clientHeight
    el.width = w * dpr; el.height = h * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  resize()

  const count = Math.round(Math.min(70, w / 18))
  const flakes = Array.from({ length: count }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 0.8 + Math.random() * 2,
    s: 0.25 + Math.random() * 0.6,
    d: Math.random() * Math.PI * 2,
  }))

  const tick = () => {
    ctx.clearRect(0, 0, w, h)
    ctx.fillStyle = props.tone === 'light' ? 'rgba(21,62,44,0.22)' : 'rgba(255,255,255,0.75)'
    for (const f of flakes) {
      f.y += f.s
      f.d += 0.01
      f.x += Math.sin(f.d) * 0.3
      if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w }
      ctx.beginPath()
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
      ctx.fill()
    }
    frame = requestAnimationFrame(tick)
  }
  tick()

  window.addEventListener('resize', resize)
  stop = () => { cancelAnimationFrame(frame); window.removeEventListener('resize', resize) }
}

watch(canvas, (el) => { if (el) start(el) })
onBeforeUnmount(() => stop())
</script>

<style scoped>
.festive-snow {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}
</style>
