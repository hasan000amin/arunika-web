<script setup lang="ts">
// Scene 3D three.js, beda di tiap halaman:
// flame (beranda dan error), dust (latar hero beranda), globe (about),
// orbit (divisions), gems (products), waves (contact), vault (privacy), grid (terms).
const props = withDefaults(defineProps<{ scene?: string; grand?: boolean }>(), { scene: 'flame', grand: false })

const host = ref<HTMLElement | null>(null)
const colorMode = useColorMode()
const isDark = computed(() => colorMode.value === 'dark')

let cleanup: (() => void) | null = null

onMounted(async () => {
  if (!host.value) return
  try {
    const THREE = await import('three')
    cleanup = startScene(THREE, host.value, props.scene, props.grand, () => isDark.value)
  } catch {
    cleanup = null
  }
})

onBeforeUnmount(() => {
  cleanup?.()
  cleanup = null
})

function startScene(THREE: any, el: HTMLElement, sceneName: string, grand: boolean, dark: () => boolean) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.setClearColor(0x000000, 0)
  el.appendChild(renderer.domElement)
  renderer.domElement.style.display = 'block'
  renderer.domElement.style.width = '100%'
  renderer.domElement.style.height = '100%'

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100)
  camera.position.set(0, 0.05, sceneName === 'flame' ? 5.2 : 6.6)

  function radialTexture(inner: string, outer: string) {
    const c = document.createElement('canvas')
    c.width = c.height = 128
    const ctx = c.getContext('2d')!
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
    g.addColorStop(0, inner)
    g.addColorStop(1, outer)
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 128, 128)
    return new THREE.CanvasTexture(c)
  }
  const dotTex = radialTexture('rgba(255,255,255,1)', 'rgba(255,255,255,0)')
  // Tekstur cahaya memudar cepat agar tepi canvas tidak terlihat sebagai kotak
  const glowCanvas = document.createElement('canvas')
  glowCanvas.width = glowCanvas.height = 256
  const gtx = glowCanvas.getContext('2d')!
  const grad = gtx.createRadialGradient(128, 128, 0, 128, 128, 128)
  grad.addColorStop(0, 'rgba(255,205,110,0.85)')
  grad.addColorStop(0.35, 'rgba(255,205,110,0.38)')
  grad.addColorStop(0.7, 'rgba(255,205,110,0)')
  grad.addColorStop(1, 'rgba(255,205,110,0)')
  gtx.fillStyle = grad
  gtx.fillRect(0, 0, 256, 256)
  const glowTex = new THREE.CanvasTexture(glowCanvas)

  // ===== Registri tema: material ditandai peran, diatur ulang saat tema berganti =====
  const themed: { mat: any; role: string; base: number }[] = []
  const themeCallbacks: (() => void)[] = []
  const themeState = { waveAlpha: 0.85 }
  function reg(mat: any, role: string, base = 1) {
    themed.push({ mat, role, base })
    return mat
  }
  const ROLE_THEME: Record<string, { dark: any; light: any }> = {
    line: { dark: { color: '#d9a441', opacity: 0.8, additive: true }, light: { color: '#b57e1e', opacity: 0.7, additive: false } },
    fill: { dark: { color: '#eec27a', opacity: 0.95, additive: false }, light: { color: '#c07f16', opacity: 0.95, additive: false } },
    points: { dark: { color: '#e8bc60', opacity: 0.85, additive: true }, light: { color: '#a8741a', opacity: 0.55, additive: false } },
    dust: { dark: { color: '#e8bc60', opacity: 0.7, additive: true }, light: { color: '#b57e1e', opacity: 0.45, additive: false } }
  }
  function applyTheme() {
    const d = dark()
    for (const { mat, role, base } of themed) {
      if (role === 'glow') {
        mat.color.set('#d9a441')
        mat.opacity = base * (d ? 1 : 0.55)
        mat.blending = d ? THREE.AdditiveBlending : THREE.NormalBlending
      } else if (role === 'wave') {
        mat.color.set(d ? '#d9a441' : '#b57e1e')
        themeState.waveAlpha = d ? 0.85 : 0.6
      } else {
        const t = ROLE_THEME[role]?.[d ? 'dark' : 'light']
        if (!t) continue
        mat.color?.set?.(t.color)
        mat.opacity = t.opacity * base
        mat.blending = t.additive ? THREE.AdditiveBlending : THREE.NormalBlending
      }
      mat.needsUpdate = true
    }
    themeCallbacks.forEach(fn => fn())
  }

  const ctx = { THREE, dotTex, glowTex, reg, onTheme: (fn: () => void) => themeCallbacks.push(fn), themeState, dark }

  function makeGlow(scale: number, base: number, z = -0.8) {
    const mat = reg(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false }), 'glow', base)
    const s = new THREE.Sprite(mat)
    s.scale.setScalar(scale)
    s.position.z = z
    return s
  }
  function makeDust(count: number, rMin: number, rMax: number) {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = rMin + Math.random() * (rMax - rMin)
      const th = Math.random() * Math.PI * 2
      const ph = Math.acos(2 * Math.random() - 1)
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th)
      pos[i * 3 + 1] = r * Math.cos(ph) * 0.55
      pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th)
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    const mat = reg(new THREE.PointsMaterial({ size: 0.045, map: dotTex, transparent: true, depthWrite: false, sizeAttenuation: true }), 'dust')
    return new THREE.Points(geo, mat)
  }
  function pointsSphere(count: number, radius: number, size: number) {
    const pos = new Float32Array(count * 3)
    const golden = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2
      const rad = Math.sqrt(Math.max(0, 1 - y * y))
      const theta = golden * i
      pos[i * 3] = Math.cos(theta) * rad * radius
      pos[i * 3 + 1] = y * radius
      pos[i * 3 + 2] = Math.sin(theta) * rad * radius
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    const mat = reg(new THREE.PointsMaterial({ size, map: dotTex, transparent: true, depthWrite: false, sizeAttenuation: true }), 'points')
    return new THREE.Points(geo, mat)
  }
  ctx.makeGlow = makeGlow
  ctx.makeDust = makeDust
  ctx.pointsSphere = pointsSphere

  const BUILDERS: Record<string, (c: any, grand: boolean) => { group: any; update: (t: number) => void }> = {
    flame: buildFlame,
    dust: buildDust,
    globe: buildGlobe,
    orbit: buildOrbit,
    gems: buildGems,
    waves: buildWaves,
    vault: buildVault,
    grid: buildGrid
  }

  const outer = new THREE.Group()
  scene.add(outer)
  const built = (BUILDERS[sceneName] || buildFlame)(ctx, grand)
  outer.add(built.group)

  applyTheme()
  const stopWatch = watch(isDark, applyTheme)

  let targetRX = 0
  let targetRY = 0
  function onPointer(e: PointerEvent) {
    targetRY = (e.clientX / window.innerWidth - 0.5) * 0.3
    targetRX = (e.clientY / window.innerHeight - 0.5) * 0.18
  }
  window.addEventListener('pointermove', onPointer, { passive: true })

  const HERO_SCENES = ['globe', 'orbit', 'gems', 'waves', 'vault']
  function resize() {
    const w = el.clientWidth || 1
    const h = el.clientHeight || 1
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    if (HERO_SCENES.includes(sceneName)) {
      const wide = w / h >= 1.4
      built.group.position.x = wide ? 3.6 : 0
      built.group.position.y = wide ? -0.34 : 0
      built.group.scale.setScalar(wide ? 0.95 : 0.85)
    }
    if (sceneName === 'dust') built.group.scale.x = Math.min(Math.max(w / h, 1), 2.4)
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
  function frame() {
    raf = requestAnimationFrame(frame)
    if (!visible || document.hidden) return
    const t = clock.getElapsedTime()
    built.update(t)
    outer.rotation.y += (targetRY - outer.rotation.y) * 0.04
    outer.rotation.x += (targetRX - outer.rotation.x) * 0.04
    renderer.render(scene, camera)
  }
  if (reduced) {
    built.update(1.4)
    renderer.render(scene, camera)
  } else {
    frame()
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

// ================= FLAME: api pelita partikel =================
function buildFlame(ctx: any, grand: boolean) {
  const { THREE, dotTex, reg } = ctx
  const group = new THREE.Group()
  group.add(ctx.makeGlow(grand ? 4.6 : 4.8, grand ? 0.5 : 0.5))
  if (grand) group.add(ctx.makeGlow(6.2, 0.24, -1.4))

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
  function flameColor(t: number, core: boolean) {
    if (t < 0.35) tmpC.copy(cA).lerp(cB, t / 0.35)
    else if (t < 0.7) tmpC.copy(cB).lerp(cC, (t - 0.35) / 0.35)
    else tmpC.copy(cC).lerp(cD, (t - 0.7) / 0.3)
    if (core) tmpC.lerp(cCore, 0.55)
    return tmpC
  }

  const N = grand ? 1600 : 950
  const pos = new Float32Array(N * 3)
  const col = new Float32Array(N * 3)
  const seeds: { a: number; t0: number; rr: number; speed: number; phase: number; core: boolean }[] = []
  for (let i = 0; i < N; i++) {
    const core = i % 4 === 0
    seeds.push({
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
  const mat = new THREE.PointsMaterial({ size: 0.075, map: dotTex, transparent: true, depthWrite: false, vertexColors: true, sizeAttenuation: true })
  const flame = new THREE.Points(geo, mat)
  group.add(flame)

  ctx.onTheme(() => {
    const d = ctx.dark()
    const pal = d ? PALETTES.dark : PALETTES.light
    cA.set(pal.a); cB.set(pal.b); cC.set(pal.c); cD.set(pal.d); cCore.set(pal.core)
    mat.blending = d ? THREE.AdditiveBlending : THREE.NormalBlending
    mat.opacity = d ? 0.95 : 1
    mat.size = d ? 0.075 : 0.09
    mat.needsUpdate = true
  })

  // Bara api yang naik di sekeliling api utama (khusus versi grand)
  let embers: any = null
  let emberSeeds: { x: number; z: number; y0: number; speed: number; phase: number }[] = []
  if (grand) {
    const E = 130
    const ePos = new Float32Array(E * 3)
    for (let i = 0; i < E; i++) {
      const r = Math.sqrt(Math.random()) * 1.7
      const a = Math.random() * Math.PI * 2
      emberSeeds.push({ x: Math.cos(a) * r, z: Math.sin(a) * r, y0: Math.random() * 3.6, speed: 0.25 + Math.random() * 0.5, phase: Math.random() * Math.PI * 2 })
    }
    const eGeo = new THREE.BufferGeometry()
    eGeo.setAttribute('position', new THREE.BufferAttribute(ePos, 3))
    const eMat = reg(new THREE.PointsMaterial({ size: 0.05, map: dotTex, transparent: true, depthWrite: false, sizeAttenuation: true }), 'points')
    embers = new THREE.Points(eGeo, eMat)
    group.add(embers)
  }

  // Cincin emas miring dengan satu satelit kecil (khusus versi grand)
  let ringGroup: any = null
  let orbiter: any = null
  if (grand) {
    ringGroup = new THREE.Group()
    ringGroup.rotation.set(1.15, 0.25, 0)
    const ringMat = reg(new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false }), 'line', 0.85)
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.012, 8, 140), ringMat)
    ringGroup.add(ring)
    orbiter = new THREE.Group()
    const orbMat = reg(new THREE.MeshBasicMaterial({ transparent: true }), 'fill')
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.065, 16, 16), orbMat)
    orbiter.add(orb)
    const oGlow = ctx.makeGlow(0.55, 0.8, 0)
    orbiter.add(oGlow)
    ringGroup.add(orbiter)
    group.add(ringGroup)
  }

  const dust = ctx.makeDust(grand ? 320 : 260, 1.9, 3.6)
  group.add(dust)

  function update(t: number) {
    const posAttr = flame.geometry.getAttribute('position')
    const colAttr = flame.geometry.getAttribute('color')
    for (let i = 0; i < seeds.length; i++) {
      const s = seeds[i]
      const tt = (s.t0 + t * 0.045 * s.speed) % 1
      const profile = 0.62 * Math.pow(Math.sin(Math.PI * Math.pow(tt, 0.85)), 0.9) * (1 - 0.25 * tt) + 0.03
      const ang = s.a + t * 0.5 + tt * 2.2
      const flick = 1 + 0.07 * Math.sin(t * 2.4 + s.phase + tt * 6)
      const r = profile * s.rr * flick
      posAttr.setXYZ(i, Math.cos(ang) * r, -1.05 + tt * 2.1, Math.sin(ang) * r)
      flameColor(tt, s.core)
      colAttr.setXYZ(i, tmpC.r, tmpC.g, tmpC.b)
    }
    posAttr.needsUpdate = true
    colAttr.needsUpdate = true
    flame.rotation.z = 0.04 * Math.sin(t * 0.9)
    dust.rotation.y = t * 0.02
    if (embers) {
      const ep = embers.geometry.getAttribute('position')
      for (let i = 0; i < emberSeeds.length; i++) {
        const s = emberSeeds[i]
        const y = -1.8 + ((s.y0 + t * s.speed) % 3.6)
        ep.setXYZ(i, s.x + Math.sin(t * 0.8 + s.phase) * 0.08, y, s.z)
      }
      ep.needsUpdate = true
    }
    if (ringGroup && orbiter) {
      ringGroup.rotation.z = t * 0.06
      const a = t * 0.45
      orbiter.position.set(Math.cos(a) * 1.55, Math.sin(a) * 1.55, 0)
    }
  }
  return { group, update }
}

// ================= DUST: debu emas latar =================
function buildDust(ctx: any) {
  const group = new THREE.Group()
  group.add(ctx.makeGlow(7, 0.22))
  const dust = ctx.makeDust(430, 1.9, 3.6)
  group.add(dust)
  return { group, update: (t: number) => { dust.rotation.y = t * 0.02 } }
}

// ================= GLOBE: bola dunia partikel (About) =================
function buildGlobe(ctx: any) {
  const { THREE, reg } = ctx
  const group = new THREE.Group()
  group.add(ctx.makeGlow(4.4, 0.5))
  const sphere = ctx.pointsSphere(1500, 1.45, 0.05)
  group.add(sphere)
  const ringMat = () => reg(new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false }), 'line')
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.78, 0.008, 8, 140), ringMat())
  ring1.rotation.set(1.35, 0.3, 0)
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.78, 0.008, 8, 140), ringMat())
  ring2.rotation.set(1.05, -0.55, 0.4)
  group.add(ring1, ring2)
  group.add(ctx.makeDust(140, 2.1, 3.4))
  function update(t: number) {
    sphere.rotation.y = t * 0.12
    ring1.rotation.z = t * 0.05
    ring2.rotation.z = -t * 0.04
    group.position.y = Math.sin(t * 0.6) * 0.06
  }
  return { group, update }
}

// ================= ORBIT: inti bercahaya dan satelit (Divisions) =================
function buildOrbit(ctx: any) {
  const { THREE, reg } = ctx
  const group = new THREE.Group()
  group.add(ctx.makeGlow(2.8, 0.85))
  const core = ctx.pointsSphere(320, 0.34, 0.05)
  group.add(core)
  const pivots: { pivot: any; orbiter: any; radius: number; speed: number; phase: number }[] = []
  const defs = [
    { r: 0.85, tilt: [0.5, 0.2, 0.1], speed: 0.9 },
    { r: 1.3, tilt: [1.1, -0.4, 0.3], speed: 0.6 },
    { r: 1.78, tilt: [0.25, 0.7, -0.2], speed: 0.42 }
  ]
  for (const d of defs) {
    const pivot = new THREE.Group()
    pivot.rotation.set(d.tilt[0], d.tilt[1], d.tilt[2])
    const ringMat = reg(new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false }), 'line')
    const ring = new THREE.Mesh(new THREE.TorusGeometry(d.r, 0.009, 8, 140), ringMat)
    pivot.add(ring)
    const orbiter = new THREE.Group()
    const orbMat = reg(new THREE.MeshBasicMaterial({ transparent: true }), 'fill')
    orbiter.add(new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 16), orbMat))
    orbiter.add(ctx.makeGlow(0.6, 0.8, 0))
    pivot.add(orbiter)
    group.add(pivot)
    pivots.push({ pivot, orbiter, radius: d.r, speed: d.speed, phase: Math.random() * Math.PI * 2 })
  }
  group.add(ctx.makeDust(140, 2.2, 3.4))
  function update(t: number) {
    core.rotation.y = t * 0.3
    for (const p of pivots) {
      const a = t * p.speed + p.phase
      p.orbiter.position.set(Math.cos(a) * p.radius, Math.sin(a) * p.radius, 0)
      p.pivot.rotation.y = Math.sin(t * 0.11 + p.phase) * 0.12
    }
  }
  return { group, update }
}

// ================= GEMS: permata geometris melayang (Products) =================
function buildGems(ctx: any) {
  const { THREE, reg } = ctx
  const group = new THREE.Group()
  group.add(ctx.makeGlow(4.6, 0.35))
  const geos = [new THREE.IcosahedronGeometry(1, 0), new THREE.OctahedronGeometry(1, 0), new THREE.TetrahedronGeometry(1, 0)]
  const spots = [
    { x: -1.75, y: 0.5, s: 0.42 }, { x: -0.9, y: -0.62, s: 0.32 }, { x: 0, y: 0.78, s: 0.5 },
    { x: 0.92, y: -0.4, s: 0.36 }, { x: 1.78, y: 0.55, s: 0.44 }, { x: 0.3, y: 0.02, s: 0.26 }
  ]
  const gems: { g: any; baseY: number; phase: number; sx: number; sy: number }[] = []
  spots.forEach((sp, i) => {
    const g = new THREE.Group()
    const geo = geos[i % geos.length]
    const wireMat = reg(new THREE.MeshBasicMaterial({ wireframe: true, transparent: true }), 'line', 1.15)
    const wire = new THREE.Mesh(geo, wireMat)
    const fillMat = reg(new THREE.MeshBasicMaterial({ transparent: true }), 'fill', 0.8)
    const fill = new THREE.Mesh(geo, fillMat)
    fill.scale.setScalar(0.55)
    g.add(wire, fill)
    g.position.set(sp.x, sp.y, 0)
    g.scale.setScalar(sp.s)
    group.add(g)
    gems.push({ g, baseY: sp.y, phase: i * 1.13, sx: 0.25 + (i % 3) * 0.12, sy: 0.3 + (i % 4) * 0.09 })
  })
  group.add(ctx.makeDust(140, 2.2, 3.4))
  function update(t: number) {
    for (const m of gems) {
      m.g.rotation.x = t * m.sx + m.phase
      m.g.rotation.y = t * m.sy + m.phase
      m.g.position.y = m.baseY + Math.sin(t * 0.8 + m.phase) * 0.12
    }
  }
  return { group, update }
}

// ================= WAVES: gelombang sinyal (Contact) =================
function buildWaves(ctx: any) {
  const { THREE, reg } = ctx
  const group = new THREE.Group()
  group.add(ctx.makeGlow(2, 0.8))
  const coreMat = reg(new THREE.MeshBasicMaterial({ transparent: true }), 'fill')
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 16), coreMat)
  group.add(core)
  const rings: { mesh: any; mat: any }[] = []
  for (let i = 0; i < 4; i++) {
    const mat = reg(new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide }), 'wave')
    const mesh = new THREE.Mesh(new THREE.RingGeometry(0.96, 1.0, 72), mat)
    group.add(mesh)
    rings.push({ mesh, mat })
  }
  group.add(ctx.makeDust(140, 2.2, 3.4))
  function update(t: number) {
    rings.forEach((r, i) => {
      const s = (t * 0.16 + i * 0.25) % 1
      const scale = 0.25 + s * 1.95
      r.mesh.scale.setScalar(scale)
      r.mat.opacity = (1 - s) * ctx.themeState.waveAlpha
    })
    const pulse = 1 + Math.sin(t * 2.2) * 0.15
    core.scale.setScalar(pulse)
  }
  return { group, update }
}

// ================= VAULT: kubah pelindung (Privacy) =================
function buildVault(ctx: any) {
  const { THREE, reg } = ctx
  const group = new THREE.Group()
  group.add(ctx.makeGlow(3.8, 0.5))
  const outerMat = reg(new THREE.MeshBasicMaterial({ wireframe: true, transparent: true }), 'line', 0.9)
  const outer = new THREE.Mesh(new THREE.IcosahedronGeometry(1.5, 2), outerMat)
  group.add(outer)
  const inner = ctx.pointsSphere(750, 0.85, 0.05)
  group.add(inner)
  const ringMat = reg(new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false }), 'line')
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.88, 0.01, 8, 140), ringMat)
  ring.rotation.set(1.25, 0, 0.3)
  group.add(ring)
  group.add(ctx.makeDust(140, 2.2, 3.4))
  function update(t: number) {
    outer.rotation.y = t * 0.1
    outer.rotation.x = t * 0.04
    inner.rotation.y = -t * 0.16
    ring.rotation.z = t * 0.05
    group.position.y = Math.sin(t * 0.55) * 0.05
  }
  return { group, update }
}

// ================= GRID: gelombang titik terstruktur (Terms) =================
function buildGrid(ctx: any) {
  const { THREE, reg } = ctx
  const group = new THREE.Group()
  const COLS = 110
  const ROWS = 24
  const pos = new Float32Array(COLS * ROWS * 3)
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  const mat = reg(new THREE.PointsMaterial({ size: 0.05, map: ctx.dotTex, transparent: true, depthWrite: false, sizeAttenuation: true }), 'points')
  const points = new THREE.Points(geo, mat)
  points.rotation.x = -0.55
  points.position.y = -0.4
  group.add(points)
  function update(t: number) {
    const attr = points.geometry.getAttribute('position')
    let k = 0
    for (let i = 0; i < COLS; i++) {
      const x = -4.6 + (i / (COLS - 1)) * 9.2
      for (let j = 0; j < ROWS; j++) {
        const z = -1.6 + (j / (ROWS - 1)) * 3.2
        const y = Math.sin(x * 0.9 + t * 1.1) * 0.16 + Math.cos(z * 2.2 + t * 0.7) * 0.12
        attr.setXYZ(k++, x, y, z)
      }
    }
    attr.needsUpdate = true
  }
  return { group, update }
}
</script>

<template>
  <div ref="host" class="relative block" aria-hidden="true" />
</template>
