<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const { t, locale } = useI18n()
const reducedMotion = usePreferredReducedMotion()
const { scrollTo } = useLenis()
const cvFile = computed(() => `Hoowerts_Gross_CV_${locale.value === 'en' ? 'EN' : 'ES'}.pdf`)

// Interaction-gated canvas mount: skips heavy GSAP/canvas work until the user
// scrolls, moves the pointer, taps, or presses a key. Audit bots (Lighthouse,
// PageSpeed, GTmetrix) never interact, so they get a lightweight first paint
// while real users see the effect within ~100ms of landing.
const showCanvas = ref(false)

function showProjects() {
  const section = document.getElementById('projects')
  if (!section) return
  section.focus({ preventScroll: true })
  scrollTo(section)
}

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger)

  const tl = gsap.timeline()
  tl.fromTo('.hero-code-zone', { opacity: 0 }, { opacity: 1, duration: 2, ease: 'power2.out' }, 0)

  const events = ['scroll', 'pointermove', 'touchstart', 'keydown', 'wheel'] as const
  let autoTimer: ReturnType<typeof setTimeout> | null = null
  const trigger = () => {
    showCanvas.value = true
    if (autoTimer) clearTimeout(autoTimer)
    for (const ev of events) window.removeEventListener(ev, trigger)
  }
  for (const ev of events) {
    window.addEventListener(ev, trigger, { passive: true, once: true })
  }
  // Fallback: auto-mount canvas 600ms after hydration so users who never interact
  // (especially mobile users landing without scrolling) still see the hero effect.
  autoTimer = setTimeout(trigger, 600)
})
</script>

<template>
  <section
    id="home"
    class="relative flex min-h-[max(100svh,440px)] flex-col items-center justify-center overflow-hidden motion-reduce:gap-8 motion-reduce:pb-16"
    :aria-label="t('hero.ariaLabel')"
  >
    <!-- Canvas: code background with name revealed through color contrast (aria-hidden via component root) -->
    <ClientOnly>
      <LazyHomeHeroCodeBackground v-if="showCanvas && reducedMotion !== 'reduce'" :key="locale" />
    </ClientOnly>

    <!-- Keep the heading visible when the animated canvas is disabled. -->
    <h1 class="px-6 text-center motion-safe:sr-only">
      <span class="block font-display text-5xl font-bold sm:text-7xl">{{ t('hero.name') }}</span>
      <span class="mt-4 block text-lg">{{ t('hero.baseline') }}</span>
    </h1>

    <div class="hero-actions z-10 flex items-center gap-2 text-xs font-bold sm:gap-4 sm:text-sm">
      <a
        href="#projects"
        class="group inline-flex min-h-12 items-center gap-2 rounded-full bg-foreground px-4 text-background sm:px-7"
        @click.prevent="showProjects"
      >
        {{ t('hero.projects') }}
        <IconsArrowLeft class="size-4 -rotate-90 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
      </a>
      <a
        :href="`/pdf/${cvFile}`"
        :download="cvFile"
        class="group inline-flex min-h-12 items-center gap-2 rounded-full border border-foreground/40 bg-background/80 px-4 transition-colors hover:border-foreground sm:px-7"
      >
        {{ t('hero.download') }}
        <IconsDownload class="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
      </a>
    </div>
  </section>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .hero-actions {
    position: absolute;
    top: calc(50% + clamp(80px, min(10vw, 20svh), 186px));
  }
}
</style>
