<script setup lang="ts">
// LoadingTrail: indikator muat "jejak emas" khas Arunika.
// 1) Intro: kurva S emas tergambar progresif di tengah layar saat aplikasi
//    pertama dimuat, kepala garis bercahaya, lalu memudar (±1,4 detik total).
// 2) Transisi halaman: jejak emas tipis menyapu bagian atas viewport
//    mengikuti hook page:start / page:finish dari Nuxt.
// Menghormati prefers-reduced-motion (versi statis + fade sederhana).
// Kedua lapis position fixed dan pointer-events none: tidak menggeser layout.

const INTRO_PATH = 'M 14 108 C 96 108 128 44 210 44 C 292 44 322 104 426 52'
const ROUTE_PATH = 'M -10 16 C 240 6 480 22 720 12 C 960 2 1200 20 1450 10'
const INTRO_MS = 1250

const introPath = ref<SVGPathElement | null>(null)
const introGlow = ref<SVGPathElement | null>(null)
const introDot = ref<SVGGElement | null>(null)
const introGone = ref(false)
const introFading = ref(false)

const routeState = ref<'hidden' | 'active' | 'done'>('hidden')
const routeCycle = ref(0)

let raf = 0
const timers: ReturnType<typeof setTimeout>[] = []
let routeTimer: ReturnType<typeof setTimeout> | undefined

function setIntroDash(value: string) {
  for (const el of [introPath.value, introGlow.value]) {
    if (el) {
      el.style.strokeDasharray = value
      el.style.strokeDashoffset = value
    }
  }
}

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const path = introPath.value

  if (path) {
    const len = path.getTotalLength()
    if (reduced) {
      // Versi statis: jalur tampil utuh sebentar, lalu fade sederhana.
      setIntroDash('none')
      for (const el of [introPath.value, introGlow.value]) {
        if (el) el.style.strokeDashoffset = '0'
      }
      timers.push(setTimeout(() => { introFading.value = true }, 550))
      timers.push(setTimeout(() => { introGone.value = true }, 1050))
    } else {
      setIntroDash('100')
      const dot = introDot.value
      const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
      const start = performance.now()
      const tick = (now: number) => {
        const t = Math.min((now - start) / INTRO_MS, 1)
        const e = easeInOut(t)
        for (const el of [introPath.value, introGlow.value]) {
          if (el) el.style.strokeDashoffset = String(100 * (1 - e))
        }
        if (dot) {
          const p = path.getPointAtLength(len * e)
          dot.setAttribute('transform', `translate(${p.x} ${p.y})`)
          const fadeIn = Math.min(t / 0.1, 1)
          const fadeOut = t > 0.82 ? Math.max(1 - (t - 0.82) / 0.18, 0) : 1
          dot.style.opacity = String(fadeIn * fadeOut)
        }
        if (t < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
      timers.push(setTimeout(() => { introFading.value = true }, INTRO_MS + 170))
      timers.push(setTimeout(() => { introGone.value = true }, INTRO_MS + 620))
    }
  }

  const nuxtApp = useNuxtApp()
  nuxtApp.hooks.hook('page:start', () => {
    if (routeTimer) clearTimeout(routeTimer)
    routeCycle.value += 1
    routeState.value = 'active'
  })
  nuxtApp.hooks.hook('page:finish', () => {
    if (routeState.value !== 'active') return
    routeState.value = 'done'
    routeTimer = setTimeout(() => { routeState.value = 'hidden' }, 430)
  })
})

onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  timers.forEach(clearTimeout)
  if (routeTimer) clearTimeout(routeTimer)
})
</script>

<template>
  <!-- Intro pemuatan awal -->
  <div
    v-if="!introGone"
    class="lt-intro pointer-events-none fixed inset-0 z-[90] flex items-center justify-center transition-opacity duration-500"
    :class="introFading ? 'opacity-0' : 'opacity-100'"
    aria-hidden="true"
  >
    <svg class="w-[min(440px,72vw)]" viewBox="0 0 440 160" fill="none">
      <defs>
        <linearGradient id="ltIntroGrad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="440" y2="0">
          <stop offset="0" stop-color="#C68F2E" stop-opacity="0.25" />
          <stop offset="0.45" stop-color="#C68F2E" stop-opacity="0.65" />
          <stop offset="0.8" stop-color="#D9A441" stop-opacity="0.95" />
          <stop offset="1" stop-color="#E3B45F" stop-opacity="1" />
        </linearGradient>
      </defs>
      <path
        ref="introGlow"
        :d="INTRO_PATH"
        pathLength="100"
        stroke="#D9A441"
        stroke-width="13"
        stroke-linecap="round"
        opacity="0.5"
        style="filter: blur(8px); stroke-dasharray: 100; stroke-dashoffset: 100"
      />
      <path
        ref="introPath"
        :d="INTRO_PATH"
        pathLength="100"
        stroke="url(#ltIntroGrad)"
        stroke-width="5"
        stroke-linecap="round"
        style="stroke-dasharray: 100; stroke-dashoffset: 100; filter: drop-shadow(0 0 6px rgba(217, 164, 65, 0.55))"
      />
      <g ref="introDot" opacity="0">
        <circle r="13" fill="#E3B45F" opacity="0.5" style="filter: blur(5px)" />
        <circle r="4.6" fill="#EECF95" />
        <circle r="2" fill="#FBF3E2" />
      </g>
    </svg>
  </div>

  <!-- Jejak transisi antar halaman, di tepi atas viewport -->
  <div
    class="pointer-events-none fixed inset-x-0 top-0 z-[95] transition-opacity duration-500"
    :class="routeState === 'hidden' ? 'opacity-0' : 'opacity-100'"
    aria-hidden="true"
  >
    <svg
      :key="routeCycle"
      class="h-[26px] w-full"
      viewBox="0 0 1440 26"
      preserveAspectRatio="none"
      fill="none"
    >
      <defs>
        <linearGradient id="ltRouteGrad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1440" y2="0">
          <stop offset="0" stop-color="#C68F2E" stop-opacity="0.2" />
          <stop offset="0.55" stop-color="#D9A441" stop-opacity="0.8" />
          <stop offset="1" stop-color="#E3B45F" stop-opacity="1" />
        </linearGradient>
      </defs>
      <path
        class="lt-route-glow"
        :class="routeState === 'done' ? 'lt-route-done' : 'lt-route-run'"
        :d="ROUTE_PATH"
        pathLength="100"
        stroke="#D9A441"
        stroke-width="10"
        stroke-linecap="round"
        opacity="0.45"
        style="filter: blur(6px)"
      />
      <path
        class="lt-route-line"
        :class="routeState === 'done' ? 'lt-route-done' : 'lt-route-run'"
        :d="ROUTE_PATH"
        pathLength="100"
        stroke="url(#ltRouteGrad)"
        stroke-width="3.5"
        stroke-linecap="round"
        style="filter: drop-shadow(0 0 5px rgba(217, 164, 65, 0.5))"
      />
    </svg>
  </div>
</template>

<style scoped>
/* Komet emas menyapu jalur atas saat halaman berganti. */
.lt-route-run {
  stroke-dasharray: 38 62;
  animation: lt-sweep 1.15s linear infinite;
}
@keyframes lt-sweep {
  from { stroke-dashoffset: 100; }
  to { stroke-dashoffset: -38; }
}
/* Saat halaman selesai dimuat: jalur tergambar utuh lalu lapis memudar. */
.lt-route-done {
  stroke-dasharray: 100 0;
  stroke-dashoffset: 0;
  animation: none;
}
/* Jaring pengaman: intro selalu hilang dari pandangan walau JS terhenti. */
.lt-intro {
  animation: lt-safety 0.6s ease 1.9s forwards;
}
@keyframes lt-safety {
  to { opacity: 0; visibility: hidden; }
}
@media (prefers-reduced-motion: reduce) {
  .lt-route-run {
    animation: none;
    stroke-dasharray: none;
    opacity: 0.75;
  }
  .lt-intro {
    animation: none;
  }
}
</style>
