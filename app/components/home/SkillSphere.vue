<script setup lang="ts">
import { skills, skillCategories } from '~/data/skills'

const activeSkill = defineModel<string | null>('activeSkill', { default: null })
const { locale, t } = useI18n()
const labels = computed(() => locale.value === 'es'
  ? { title: 'Un universo de posibilidades', hint: 'Arrastra para explorar', label: 'Esfera interactiva de tecnologías', pause: 'Pausar rotación', play: 'Activar rotación', keys: 'Usa las flechas para girar y Tab para explorar las tecnologías.', count: 'tecnologías conectadas' }
  : { title: 'A universe of possibilities', hint: 'Drag to explore', label: 'Interactive technology sphere', pause: 'Pause rotation', play: 'Start rotation', keys: 'Use arrow keys to rotate and Tab to explore technologies.', count: 'connected technologies' })
const root = ref<HTMLElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)
const nodes = ref<HTMLButtonElement[]>([])
const paused = ref(false)
const reduced = ref(false)
const dragging = ref(false)
const focused = ref<string | null>(null)
const selected = computed(() => focused.value || activeSkill.value)
const category = computed(() => {
  const group = skillCategories.find(group => group.items.some(skill => skill.name === selected.value))
  return group ? t(`skills.categories.${group.category}`) : ''
})
const points = skills.map((skill, index) => {
  const y = 1 - 2 * (index + 0.5) / skills.length
  const theta = index * Math.PI * (3 - Math.sqrt(5))
  return { ...skill, x: Math.sqrt(1 - y * y) * Math.cos(theta), y, z: Math.sqrt(1 - y * y) * Math.sin(theta) }
})
let width = 500
let height = 520
let angleX = -0.18
let angleY = 0.35
let speedX = 0
let speedY = 0.002
let pointer: { id: number, x: number, y: number, startX: number, startY: number, moved: boolean } | null = null
let visible = false
let frame = 0
let previousTime = 0
let time = 0
let resize: ResizeObserver | undefined
let observer: IntersectionObserver | undefined
let motion: MediaQueryList | undefined
let ctx: CanvasRenderingContext2D | null = null

function project(x: number, y: number, z: number, radius: number) {
  const y1 = y * Math.cos(angleX) - z * Math.sin(angleX)
  const z1 = y * Math.sin(angleX) + z * Math.cos(angleX)
  const x1 = x * Math.cos(angleY) + z1 * Math.sin(angleY)
  const z2 = -x * Math.sin(angleY) + z1 * Math.cos(angleY)
  const perspective = 3.8 / (3.8 - z2)
  return { x: width / 2 + x1 * radius * perspective, y: height / 2 + y1 * radius * perspective, z: z2, scale: perspective }
}

function draw() {
  const radius = Math.min(width * 0.34, height * 0.33)
  if (ctx) {
    ctx.clearRect(0, 0, width, height)
    // Deterministic star field: small, slow points with no random layout shifts.
    for (let i = 0; i < 48; i++) {
      const x = ((i * 137.508) % width)
      const y = ((i * 91.73) % height)
      ctx.fillStyle = `rgba(160,210,230,${0.12 + (Math.sin(time * 0.0005 + i) + 1) * 0.13})`
      ctx.beginPath()
      ctx.arc(x, y, i % 7 === 0 ? 1.2 : 0.65, 0, Math.PI * 2)
      ctx.fill()
    }
    // Latitude/longitude rails share the icons' exact rotation and projection.
    for (let rail = 0; rail < 11; rail++) {
      for (let step = 0; step < 72; step++) {
        const sample = (s: number) => {
          const a = s / 72 * Math.PI * 2
          if (rail < 5) {
            const lat = (rail - 2) * Math.PI / 7
            return project(Math.cos(lat) * Math.cos(a), Math.sin(lat), Math.cos(lat) * Math.sin(a), radius)
          }
          const longitude = (rail - 5) * Math.PI / 6
          return project(Math.cos(a) * Math.cos(longitude), Math.sin(a), Math.cos(a) * Math.sin(longitude), radius)
        }
        const a = sample(step)
        const b = sample(step + 1)
        const front = (a.z + 1) / 2
        ctx.strokeStyle = `rgba(108,201,223,${0.025 + front * 0.115})`
        ctx.lineWidth = 0.65
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()
      }
    }
    // Orbital ellipses and travelling highlights frame the globe.
    for (let orbit = 0; orbit < 2; orbit++) {
      const tilt = orbit === 0 ? -0.48 : 0.65
      ctx.save()
      ctx.translate(width / 2, height / 2)
      ctx.rotate(tilt)
      ctx.strokeStyle = orbit === 0 ? 'rgba(109,220,233,0.22)' : 'rgba(164,137,237,0.22)'
      ctx.lineWidth = 0.8
      ctx.beginPath()
      ctx.ellipse(0, 0, radius * 1.36, radius * 0.48, 0, 0, Math.PI * 2)
      ctx.stroke()
      const phase = time * 0.00016 * (orbit ? -1 : 1) + orbit * 2
      ctx.fillStyle = orbit ? '#c4b5fd' : '#a5f3fc'
      ctx.shadowColor = orbit ? '#8b5cf6' : '#22d3ee'
      ctx.shadowBlur = 16
      ctx.beginPath()
      ctx.arc(Math.cos(phase) * radius * 1.36, Math.sin(phase) * radius * 0.48, 2.3, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }
  }
  points.forEach((point, index) => {
    const node = nodes.value[index]
    if (!node) return
    const p = project(point.x, point.y, point.z, radius)
    const isSelected = selected.value === point.name
    const depth = (p.z + 1) / 2
    node.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%) scale(${p.scale * (isSelected ? 1.18 : 0.88)})`
    node.style.opacity = String(isSelected ? 1 : selected.value ? 0.16 + depth * 0.24 : 0.28 + depth * 0.72)
    node.style.zIndex = String(isSelected ? 250 : Math.round(depth * 100) + 2)
  })
}

function tick(now: number) {
  frame = 0
  const delta = previousTime ? Math.min((now - previousTime) / 16.667, 2) : 1
  previousTime = now
  if (!reduced.value && !paused.value && !selected.value && !dragging.value) {
    speedX *= Math.pow(0.97, delta)
    speedY += (0.002 - speedY) * (1 - Math.pow(0.985, delta))
    angleX += speedX * delta
    angleY += speedY * delta
    time += delta * 16.667
  }
  draw()
  if (visible && !document.hidden && !reduced.value && !paused.value) frame = requestAnimationFrame(tick)
}

function resume() {
  cancelAnimationFrame(frame)
  frame = 0
  previousTime = 0
  draw()
  if (visible && !document.hidden && !reduced.value && !paused.value) frame = requestAnimationFrame(tick)
}

function syncMotion() { reduced.value = motion?.matches ?? false; resume() }

function pointerDown(event: PointerEvent) {
  if (event.button !== 0 || (event.target as HTMLElement).closest('.skill-sphere-toggle')) return
  pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, startX: event.clientX, startY: event.clientY, moved: false }
}

function pointerMove(event: PointerEvent) {
  if (!pointer || pointer.id !== event.pointerId) return
  const dx = event.clientX - pointer.x
  const dy = event.clientY - pointer.y
  if (!pointer.moved) {
    const totalX = Math.abs(event.clientX - pointer.startX)
    const totalY = Math.abs(event.clientY - pointer.startY)
    if (event.pointerType === 'touch' && totalY > totalX && totalY > 8) { pointer = null; return }
    if (totalX + totalY < 6) return
    pointer.moved = true
    dragging.value = true
    root.value?.setPointerCapture(event.pointerId)
    activeSkill.value = null
  }
  speedY = Math.max(-0.045, Math.min(0.045, dx * 0.004))
  speedX = Math.max(-0.045, Math.min(0.045, -dy * 0.004))
  angleY += speedY
  angleX += speedX
  pointer.x = event.clientX
  pointer.y = event.clientY
  draw()
}

function pointerEnd(event: PointerEvent) {
  pointer = null
  dragging.value = false
  if (root.value?.hasPointerCapture(event.pointerId)) root.value.releasePointerCapture(event.pointerId)
}

function onKey(event: KeyboardEvent) {
  if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return
  event.preventDefault()
  if (event.key === 'ArrowLeft') angleY -= 0.15
  if (event.key === 'ArrowRight') angleY += 0.15
  if (event.key === 'ArrowUp') angleX -= 0.15
  if (event.key === 'ArrowDown') angleX += 0.15
  draw()
}

watch([selected, paused], resume)
onMounted(() => {
  ctx = canvas.value?.getContext('2d') ?? null
  motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  reduced.value = motion.matches
  motion.addEventListener('change', syncMotion)
  document.addEventListener('visibilitychange', resume)
  resize = new ResizeObserver(([entry]) => {
    if (!entry || !canvas.value) return
    width = entry.contentRect.width
    height = entry.contentRect.height
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    canvas.value.width = Math.round(width * ratio)
    canvas.value.height = Math.round(height * ratio)
    ctx?.setTransform(ratio, 0, 0, ratio, 0, 0)
    draw()
  })
  observer = new IntersectionObserver(([entry]) => { visible = entry?.isIntersecting ?? false; resume() })
  if (root.value) { resize.observe(root.value); observer.observe(root.value) }
})
onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  resize?.disconnect()
  observer?.disconnect()
  motion?.removeEventListener('change', syncMotion)
  document.removeEventListener('visibilitychange', resume)
})
</script>

<template>
  <div class="skill-sphere-shell">
    <div class="skill-sphere-heading"><span class="skill-sphere-status" />TECH ECOSYSTEM<span class="skill-sphere-edition">01 / STACK</span></div>
    <div
      ref="root"
      class="skill-sphere"
      :class="{ 'is-dragging': dragging, 'is-selected': selected }"
      role="group"
      :aria-label="`${labels.label}. ${labels.keys}`"
      tabindex="0"
      @pointerdown="pointerDown"
      @pointermove="pointerMove"
      @pointerup="pointerEnd"
      @pointercancel="pointerEnd"
      @lostpointercapture="dragging = false"
      @keydown="onKey"
      @dragstart.prevent
    >
      <div class="skill-sphere-nebula" aria-hidden="true" />
      <div class="skill-sphere-glass" aria-hidden="true"><span /></div>
      <canvas ref="canvas" class="skill-sphere-canvas" aria-hidden="true" />
      <button
        v-for="(skill, index) in skills"
        :key="skill.name"
        :ref="el => { if (el) nodes[index] = el as HTMLButtonElement }"
        type="button"
        class="skill-sphere-node"
        :class="{ 'is-active': selected === skill.name }"
        :aria-label="skill.name"
        @pointerenter="event => { if (!dragging && event.pointerType !== 'touch') activeSkill = skill.name }"
        @pointerleave="activeSkill = null"
        @focus="focused = skill.name; activeSkill = skill.name"
        @blur="focused = null; activeSkill = null"
        @click="activeSkill = skill.name"
      >
        <span class="skill-sphere-tile"><img :src="skill.logo" alt="" width="28" height="28" draggable="false"></span>
      </button>
      <div class="skill-sphere-corner skill-sphere-corner-top" aria-hidden="true">HOOWERTS GROSS<span>DEVELOPMENT SYSTEM</span></div>
      <div class="skill-sphere-toolbar">
        <span><span aria-hidden="true">↔</span> {{ labels.hint }}</span>
        <button v-if="!reduced" class="skill-sphere-toggle" type="button" :aria-label="paused ? labels.play : labels.pause" :aria-pressed="paused" @click="paused = !paused">{{ paused ? '▶' : 'Ⅱ' }}</button>
      </div>
    </div>
    <div class="skill-sphere-caption" aria-live="polite">
      <div><span class="skill-sphere-eyebrow">{{ selected ? category : `${skills.length} ${labels.count}` }}</span><p>{{ selected || labels.title }}</p></div>
      <span class="skill-sphere-caption-mark" aria-hidden="true">✳</span>
    </div>
  </div>
</template>

<style scoped src="./SkillSphere.css" />
