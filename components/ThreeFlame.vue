<script setup lang="ts">
// Api pelita 3D dari partikel, digambar dengan three.js.
// mode "flame": api lengkap dengan cahaya dan debu emas (hero beranda, halaman error).
// mode "dust": hanya debu emas halus untuk latar header halaman.
const props = withDefaults(defineProps<{ mode?: 'flame' | 'dust' }>(), { mode: 'flame' })

const host = ref<HTMLElement | null>(null)
const colorMode = useColorMode()
const isDark = computed(() => colorMode.value === 'dark')

let cleanup: (() => void) | null = null

onMounted(async () => {
  if (!host.value) return
  try {
    const THREE = await import('three')
    cleanup = startScene(THREE, host.value, props.mode, () => isDark.value)
  } catch {
    cleanup = null
  }
})

onBeforeUnmount(() => {
  cleanup?.()
  cleanup = null
})

function startScene(THREE: any, el: HTMLElement, mode: string, dark: () => boolean) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.setClearColor(0x000000, 0)
  el.appendChild(renderer.domElement)
  renderer.domElement.style.display = 'block'
  renderer.domElement.style.width = '100%'
  renderer.domElement.style.height = '100%'

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100)
  camera.position.set(0, 0.05, mode === 'flame' ? 5.2 : 6.2)

  // Tekstur lingkaran lembut untuk partikel dan cahaya
  function radialTexture(inner: string, outer: string) {
    const c = document.createElement('canvas')
    c.width = c.height = 128
    const ctx = c.getContext('2d')!
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
    g.addColorStop(0, inner)
    g.addColorStop(1, outer)
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 128, 128)
    const tex = new THREE.CanvasTexture(c)
    return tex
  }
  const dotTex = radialTexture('rgba(255,255,255,1)', 'rgba(255,255,255,0)')
  const glowTex = radialTexture('rgba(255,205,110,0.9)', 'rgba(255,205,110,0)')

  const group = new THREE.Group()
  scene.add(group)

  // Cahaya latar api
  const glowMat = new THREE.SpriteMaterial({ map: glowTex, color: 0xd9a441, transparent: true, depthWrite: false })
  const glow = new THREE.Sprite(glowMat)
  glow.scale.setScalar(mode === 'flame' ? 4.8 : 7)
  glow.position.set(0, 0.05, -0.8)
  group.add(glow)

  // ===== Partikel api =====
  let flame: any = null
  let flameSeeds: { a: number; t0: number; rr: number; speed: number; phase: number; core: boolean }[] = []
  if (mode === 'flame') {
    const N = 950
    const pos = new Float32Array(N * 3)
    const col = new Float32Array(N * 3)
    for (let i = 0; i < N; i++) {
      const core = i % 4 === 0
      flameSeeds.push({
        a: Math.random() * Math.PI * 2,
        t0: Math.random(),
        rr: core ? 0.2 + Math.random() * 0.3 : 0.55 + Math.random() * 0.5,
        speed: 0.6 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        core
      })
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3))
    const mat = new THREE.PointsMaterial({
      size: 0.075, map: dotTex, transparent: true, depthWrite: false, vertexColors: true, sizeAttenuation: true
    })
    flame = new THREE.Points(geo, mat)
    group.add(flame)
  }

  // Palet api: mode gelap memakai warna terang untuk blending aditif,
  // mode terang memakai warna yang lebih dalam agar tetap terbaca di latar krem
  const PALETTES = {
    dark: { a: '#ffe9b0', b: '#f6c453', c: '#d9a441', d: '#a8641a', core: '#fff3d6' },
    light: { a: '#f6cd63', b: '#e0a41f', c: '#bc7c14', d: '#7e520d', core: '#ffe1a1' }
  }
  const cA = new THREE.Color(PALETTES.dark.a)
  const cB = new THREE.Color(PALETTES.dark.b)
  const cC = new THREE.Color(PALETTES.dark.c)
  const cD = new THREE.Color(PALETTES.dark.d)
  const cCore = new THREE.Color(PALETTES.dark.core)
  const tmpC = new THREE.Color()

  function flameColor(t: number, core: boolean, out: any) {
    if (t < 0.35) tmpC.copy(cA).lerp(cB, t / 0.35)
    else if (t < 0.7) tmpC.copy(cB).lerp(cC, (t - 0.35) / 0.35)
    else tmpC.copy(cC).lerp(cD, (t - 0.7) / 0.3)
    if (core) tmpC.lerp(cCore, 0.55)
    out.copy(tmpC)
  }

  // ===== Debu emas =====
  const dustCount = mode === 'flame' ? 260 : 430
  const dustPos = new Float32Array(dustCount * 3)
  for (let i = 0; i < dustCount; i++) {
    const r = 1.9 + Math.random() * 1.7
    const th = Math.random() * Math.PI * 2
    const ph = Math.acos(2 * Math.random() - 1)
    dustPos[i * 3] = r * Math.sin(ph) * Math.cos(th)
    dustPos[i * 3 + 1] = r * Math.cos(ph) * 0.55
    dustPos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th)
  }
  const dustGeo = new THREE.BufferGeometry()
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3))
  const dustMat = new THREE.PointsMaterial({
    size: 0.045, map: dotTex, transparent: true, depthWrite: false, sizeAttenuation: true
  })
  const dust = new THREE.Points(dustGeo, dustMat)
  group.add(dust)

  // Tema terang atau gelap: sesuaikan warna, opasitas, dan blending
  function applyTheme() {
    const d = dark()
    const pal = d ? PALETTES.dark : PALETTES.light
    cA.set(pal.a)
    cB.set(pal.b)
    cC.set(pal.c)
    cD.set(pal.d)
    cCore.set(pal.core)
    glowMat.opacity = mode === 'flame' ? (d ? 0.5 : 0.3) : (d ? 0.22 : 0.12)
    glowMat.blending = d ? THREE.AdditiveBlending : THREE.NormalBlending
    glowMat.needsUpdate = true
    dustMat.color.set(d ? '#e8bc60' : '#b57e1e')
    dustMat.opacity = d ? 0.7 : 0.45
    dustMat.blending = d ? THREE.AdditiveBlending : THREE.NormalBlending
    dustMat.needsUpdate = true
    if (flame) {
      flame.material.blending = d ? THREE.AdditiveBlending : THREE.NormalBlending
      flame.material.opacity = d ? 0.95 : 1
      flame.material.size = d ? 0.075 : 0.09
      flame.material.needsUpdate = true
    }
  }
  applyTheme()
  const stopWatch = watch(isDark, applyTheme)

  // Parallax pointer yang halus
  let targetRX = 0
  let targetRY = 0
  function onPointer(e: PointerEvent) {
    targetRY = (e.clientX / window.innerWidth - 0.5) * 0.35
    targetRX = (e.clientY / window.innerHeight - 0.5) * 0.22
  }
  window.addEventListener('pointermove', onPointer, { passive: true })

  function resize() {
    const w = el.clientWidth || 1
    const h = el.clientHeight || 1
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    dust.scale.x = Math.min(Math.max(w / h, 1), 2.4)
  }
  resize()
  const ro = new ResizeObserver(resize)
  ro.observe(el)

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let visible = true
  const io = new IntersectionObserver(entries => { visible = entries[0]?.isIntersecting ?? true }, { threshold: 0.02 })
  io.observe(el)

  const clock = new THREE.Clock()
  let raf = 0
  const colTmp = new THREE.Color()

  function frame() {
    raf = requestAnimationFrame(frame)
    if (!visible || document.hidden) return
    const t = clock.getElapsedTime()

    if (flame) {
      const posAttr = flame.geometry.getAttribute('position')
      const colAttr = flame.geometry.getAttribute('color')
      for (let i = 0; i < flameSeeds.length; i++) {
        const s = flameSeeds[i]
        const tt = (s.t0 + t * 0.045 * s.speed) % 1
        const profile = 0.62 * Math.pow(Math.sin(Math.PI * Math.pow(tt, 0.85)), 0.9) * (1 - 0.25 * tt) + 0.03
        const ang = s.a + t * 0.5 + tt * 2.2
        const flick = 1 + 0.07 * Math.sin(t * 2.4 + s.phase + tt * 6)
        const r = profile * s.rr * flick
        posAttr.setXYZ(i, Math.cos(ang) * r, -1.05 + tt * 2.1, Math.sin(ang) * r)
        flameColor(tt, s.core, colTmp)
        colAttr.setXYZ(i, colTmp.r, colTmp.g, colTmp.b)
      }
      posAttr.needsUpdate = true
      colAttr.needsUpdate = true
      flame.rotation.z = 0.04 * Math.sin(t * 0.9)
    }

    dust.rotation.y = t * 0.02
    group.rotation.y += (targetRY - group.rotation.y) * 0.04
    group.rotation.x += (targetRX - group.rotation.x) * 0.04

    renderer.render(scene, camera)
  }

  if (reduced) {
    // Satu frame diam untuk pengguna yang mengurangi gerak
    clock.getElapsedTime()
    if (flame) frame0()
    renderer.render(scene, camera)
  } else {
    frame()
  }
  function frame0() {
    const t = 1.2
    const posAttr = flame.geometry.getAttribute('position')
    const colAttr = flame.geometry.getAttribute('color')
    for (let i = 0; i < flameSeeds.length; i++) {
      const s = flameSeeds[i]
      const tt = (s.t0 + t * 0.045 * s.speed) % 1
      const profile = 0.62 * Math.pow(Math.sin(Math.PI * Math.pow(tt, 0.85)), 0.9) * (1 - 0.25 * tt) + 0.03
      const ang = s.a + t * 0.5 + tt * 2.2
      const r = profile * s.rr
      posAttr.setXYZ(i, Math.cos(ang) * r, -1.05 + tt * 2.1, Math.sin(ang) * r)
      flameColor(tt, s.core, colTmp)
      colAttr.setXYZ(i, colTmp.r, colTmp.g, colTmp.b)
    }
    posAttr.needsUpdate = true
    colAttr.needsUpdate = true
  }

  return () => {
    cancelAnimationFrame(raf)
    stopWatch()
    ro.disconnect()
    io.disconnect()
    window.removeEventListener('pointermove', onPointer)
    scene.traverse((obj: any) => {
      obj.geometry?.dispose?.()
      const m = obj.material
      if (Array.isArray(m)) m.forEach(x => { x.map?.dispose?.(); x.dispose?.() })
      else if (m) { m.map?.dispose?.(); m.dispose?.() }
    })
    dotTex.dispose()
    glowTex.dispose()
    renderer.dispose()
    renderer.domElement.remove()
  }
}
</script>

<template>
  <div ref="host" class="relative block" aria-hidden="true" />
</template>
