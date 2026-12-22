<script setup lang="ts">
import { gsap } from 'gsap'
import type { Project } from '~/types'

// Vue adaptation of the React Bits DepthCarousel supplied for this portfolio.
const props = withDefaults(defineProps<{
  projects: Project[]
  depth?: number
  spread?: number
  tilt?: number
  perspective?: number
  visibleCards?: number
  falloff?: number
  blur?: number
  duration?: number
  autoplay?: boolean
  autoplayDelay?: number
}>(), {
  depth: 220, spread: 160, tilt: 22, perspective: 1400,
  visibleCards: 4, falloff: 0.2, blur: 6, duration: 700,
  autoplay: false, autoplayDelay: 4800,
})

const { t, locale } = useI18n()
const localePath = useLocalePath()
const root = ref<HTMLElement | null>(null)
const cards = ref<HTMLElement[]>([])
const active = ref(0)
const paused = ref(false)
const hovered = ref(false)
const focused = ref(false)
const reduced = ref(false)
const inView = ref(false)
const labels = computed(() => locale.value === 'es'
  ? { previous: 'Proyecto anterior', next: 'Siguiente proyecto', pause: 'Pausar reproducción', play: 'Reproducir proyectos', hint: 'Arrastra para explorar', go: 'Ir a', of: 'de' }
  : { previous: 'Previous project', next: 'Next project', pause: 'Pause slideshow', play: 'Play slideshow', hint: 'Drag to explore', go: 'Go to', of: 'of' })
let position = 0
let scale = 1
let tween: gsap.core.Tween | undefined
let resizeObserver: ResizeObserver | undefined
let intersectionObserver: IntersectionObserver | undefined
let media: MediaQueryList | undefined
let timer: ReturnType<typeof setInterval> | undefined
let suppressClick = false
let drag: { id: number, x: number, y: number, start: number, moved: boolean } | undefined
const wrap = (value: number) => ((value % props.projects.length) + props.projects.length) % props.projects.length

function layout() {
  const count = props.projects.length
  if (!count) return
  cards.value.forEach((card, index) => {
    if (!card) return
    // Keep the next card behind the active one even with only two projects.
    let distance = wrap(index - position)
    if (distance > count - 1) distance -= count
    const back = Math.max(0, distance)
    const opacity = distance < 0 ? Math.max(0, 1 + distance) : (distance < props.visibleCards ? 1 : 0)
    card.style.transform = `translate(-50%, -50%) scale(${scale}) translateX(${props.spread * distance}px) translateZ(${-props.depth * distance}px) rotateY(${props.tilt * Math.min(back, 1)}deg)`
    card.style.opacity = String(opacity)
    card.style.filter = `brightness(${Math.max(0.15, 1 - back * props.falloff)}) blur(${Math.min(props.blur, back / Math.max(1, props.visibleCards) * props.blur)}px)`
    card.style.zIndex = String(Math.round(2000 - distance * 20))
    card.style.pointerEvents = index === active.value ? 'auto' : 'none'
  })
}

function goTo(index: number) {
  if (props.projects.length < 2) return
  tween?.kill()
  active.value = wrap(index)
  const proxy = { position }
  tween = gsap.to(proxy, {
    position: index, duration: reduced.value ? 0 : props.duration / 1000, ease: 'power3.out',
    onUpdate: () => { position = proxy.position; layout() },
    onComplete: () => { position = active.value; layout() },
  })
}

function navigate(step: number) {
  goTo(active.value + step)
}

function onPointerDown(event: PointerEvent) {
  if (event.button !== 0 || props.projects.length < 2 || (event.target as HTMLElement).closest('button')) return
  suppressClick = false
  drag = { id: event.pointerId, x: event.clientX, y: event.clientY, start: position, moved: false }
}

function onPointerMove(event: PointerEvent) {
  if (!drag || drag.id !== event.pointerId) return
  const dx = event.clientX - drag.x
  if (!drag.moved) {
    if (Math.abs(event.clientY - drag.y) > Math.abs(dx) && Math.abs(event.clientY - drag.y) > 8) { drag = undefined; return }
    if (Math.abs(dx) < 8) return
    drag.moved = true
    tween?.kill()
    root.value?.setPointerCapture(event.pointerId)
  }
  position = drag.start - dx / (440 * scale * 0.55)
  layout()
}

function onPointerEnd(event: PointerEvent) {
  if (!drag) return
  const moved = drag.moved
  suppressClick = moved
  drag = undefined
  if (root.value?.hasPointerCapture(event.pointerId)) root.value.releasePointerCapture(event.pointerId)
  if (moved) goTo(Math.round(position))
}

function onClick(event: MouseEvent) {
  if (!suppressClick) return
  event.preventDefault()
  event.stopPropagation()
  suppressClick = false
}

function onKeyDown(event: KeyboardEvent) {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
  event.preventDefault()
  navigate(event.key === 'ArrowLeft' ? -1 : 1)
}

function syncMotion() {
  reduced.value = media?.matches ?? false
  if (reduced.value) { tween?.kill(); position = active.value; layout() }
}

onMounted(() => {
  media = window.matchMedia('(prefers-reduced-motion: reduce)')
  syncMotion()
  media.addEventListener('change', syncMotion)
  resizeObserver = new ResizeObserver(([entry]) => {
    if (!entry) return
    // Keep the foreground card readable on narrow screens while exposing the next card.
    scale = Math.min(1, (entry.contentRect.width + 100) / 800)
    layout()
  })
  intersectionObserver = new IntersectionObserver(([entry]) => { inView.value = entry?.isIntersecting ?? false }, { threshold: 0.3 })
  if (root.value) { resizeObserver.observe(root.value); intersectionObserver.observe(root.value) }
  timer = setInterval(() => {
    if (props.autoplay && !paused.value && !hovered.value && !focused.value && !reduced.value && inView.value && !document.hidden && !drag) navigate(1)
  }, Math.max(600, props.autoplayDelay))
  layout()
})

watch(() => props.projects, async () => {
  tween?.kill()
  active.value = 0
  position = 0
  await nextTick()
  layout()
})

onBeforeUnmount(() => {
  tween?.kill()
  resizeObserver?.disconnect()
  intersectionObserver?.disconnect()
  media?.removeEventListener('change', syncMotion)
  clearInterval(timer)
})
</script>

<template>
  <div
    v-if="projects.length"
    ref="root"
    class="depth-carousel"
    :style="{ '--dc-perspective': `${perspective}px` }"
    role="region"
    aria-roledescription="carousel"
    :aria-label="t('projects.label')"
    tabindex="0"
    @mouseenter="hovered = true"
    @mouseleave="hovered = false"
    @focusin="focused = true"
    @focusout="focused = root?.contains($event.relatedTarget as Node) ?? false"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerEnd"
    @pointercancel="onPointerEnd"
    @click.capture="onClick"
    @keydown="onKeyDown"
    @dragstart.prevent
  >
    <div class="depth-carousel-stage">
      <article
        v-for="(project, index) in projects"
        :key="project.slug"
        :ref="el => { if (el) cards[index] = el as HTMLElement }"
        class="depth-carousel-card"
        :style="{ '--dc-accent': project.accentColor || '#00e5ff' }"
        role="group"
        aria-roledescription="slide"
        :aria-label="`${index + 1} ${labels.of} ${projects.length}: ${project.title}`"
        :aria-hidden="active !== index"
        :inert="active !== index"
      >
        <NuxtLink :to="localePath(`/projets/${project.slug}`)" class="depth-carousel-link" :tabindex="active === index ? 0 : -1">
          <div class="depth-carousel-visual" :class="{ 'is-mobile': project.isMobile }">
            <img
              :src="project.images.find(image => image.cover)?.src || project.images[0]?.src"
              :alt="project.title"
              draggable="false"
              loading="lazy"
            >
          </div>
          <div class="depth-carousel-content">
            <div class="depth-carousel-meta"><span>{{ t(`projects.items.${project.slug}.role`) }}</span><span>{{ project.year }}</span></div>
            <div class="depth-carousel-heading">
              <h3>{{ project.title }}</h3>
              <span class="depth-carousel-category">{{ t(`projects.categories.${project.category}`) }}</span>
            </div>
            <p>{{ t(`projects.items.${project.slug}.description`) }}</p>
            <div class="depth-carousel-tags"><span v-for="tech in project.technologies" :key="tech">{{ tech }}</span></div>
            <span class="depth-carousel-cta">{{ t('projects.view') }} <span aria-hidden="true">↗</span></span>
          </div>
        </NuxtLink>
      </article>
    </div>
    <div v-if="projects.length > 1" class="depth-carousel-navigation">
      <span class="depth-carousel-hint">{{ labels.hint }}</span>
      <div class="depth-carousel-controls">
        <button type="button" :aria-label="labels.previous" @click="navigate(-1)">←</button>
        <div class="depth-carousel-dots" role="group" :aria-label="t('projects.label')">
          <button
            v-for="(project, index) in projects"
            :key="project.slug"
            type="button"
            :aria-label="`${labels.go} ${project.title}`"
            :aria-current="active === index ? 'true' : undefined"
            :class="{ 'is-active': active === index }"
            @click="goTo(index)"
          ><span /></button>
        </div>
        <button type="button" :aria-label="labels.next" @click="navigate(1)">→</button>
        <button v-if="autoplay && !reduced" type="button" :aria-label="paused ? labels.play : labels.pause" @click="paused = !paused">{{ paused ? '▶' : 'Ⅱ' }}</button>
      </div>
      <span class="depth-carousel-count" :aria-live="paused || focused ? 'polite' : 'off'">{{ String(active + 1).padStart(2, '0') }} / {{ String(projects.length).padStart(2, '0') }}</span>
    </div>
  </div>
</template>

<style scoped src="./DepthCarousel.css" />
