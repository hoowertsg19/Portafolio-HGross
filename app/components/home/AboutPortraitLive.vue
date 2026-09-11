<script setup lang="ts">
const props = defineProps<{
  src: string
  alt: string
  city?: string
}>()

const city = computed(() => props.city ?? 'Masaya, Nicaragua')
const { locale } = useI18n()
const { scrollTo: lenisScrollTo } = useLenis()

// === Local time in Nicaragua — schedules at the next minute boundary so it
//     stays accurate even after long sessions or background tabs ===
const localTime = ref('')
let nextTickTimeout: ReturnType<typeof setTimeout> | null = null

function updateTime() {
  localTime.value = new Intl.DateTimeFormat(locale.value === 'es' ? 'es-NI' : 'en-US', {
    timeZone: 'America/Managua',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date())
}

// === Time-of-day slots (America/Managua) ===
type Slot = 'morning' | 'afternoon' | 'evening' | 'night' | 'weekend'
const timeSlot = ref<Slot>('afternoon')

function computeSlot(): Slot {
  const nicaraguaNow = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Managua' }))
  const hour = nicaraguaNow.getHours()
  const day = nicaraguaNow.getDay() // 0 = Sun, 6 = Sat
  if (day === 0 || day === 6) return 'weekend'
  if (hour >= 8 && hour < 12) return 'morning'
  if (hour >= 12 && hour < 18) return 'afternoon'
  if (hour >= 18 && hour < 22) return 'evening'
  return 'night'
}

function tick() {
  updateTime()
  timeSlot.value = computeSlot()
  // Schedule next tick exactly at the next minute boundary
  const now = new Date()
  const msToNextMinute = (60 - now.getSeconds()) * 1000 - now.getMilliseconds()
  nextTickTimeout = setTimeout(tick, msToNextMinute)
}

// === Browser language detection (ES vs EN) ===
const userLang = ref<'es' | 'en'>('es')
function detectLang() {
  // Prefer the i18n locale (user choice via toggle), fallback to browser
  if (locale.value === 'es' || locale.value === 'en') {
    userLang.value = locale.value
    return
  }
  if (typeof navigator !== 'undefined') {
    userLang.value = navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en'
  }
}
watch(() => locale.value, detectLang)

// === Long-pause nudge (after 5min on page) ===
const isLongPause = ref(false)
let pauseTimeout: ReturnType<typeof setTimeout> | null = null
const PAUSE_MS = 5 * 60 * 1000

// === Visibility: re-sync when user returns to tab ===
function onVisibilityChange() {
  if (document.visibilityState === 'visible') {
    updateTime()
    timeSlot.value = computeSlot()
  }
}

onMounted(() => {
  detectLang()
  tick()
  pauseTimeout = setTimeout(() => { isLongPause.value = true }, PAUSE_MS)
  document.addEventListener('visibilitychange', onVisibilityChange)
})

onUnmounted(() => {
  if (nextTickTimeout) clearTimeout(nextTickTimeout)
  if (pauseTimeout) clearTimeout(pauseTimeout)
  document.removeEventListener('visibilitychange', onVisibilityChange)
})

// === Status message dictionary (5 slots + pause, ES + EN) ===
const STATUS: Record<Slot | 'pause', { es: string, en: string }> = {
  morning: { es: '¿Tienes un proyecto? Hablemos', en: 'Got a project? Let\'s talk' },
  afternoon: { es: '¿Tienes una idea? Cuéntame', en: 'An idea? Pitch me' },
  evening: { es: 'Cerrando el día · Hablemos mañana', en: 'Wrapping up · Let\'s talk tomorrow' },
  night: { es: '¿Una idea? Escríbeme', en: 'Got an idea? Send me an email' },
  weekend: { es: '¿Algo urgente? Escríbeme', en: 'Something urgent? Email me' },
  pause: { es: '¿Tienes una pregunta? Adelante', en: 'Have a question? Go ahead' },
}

const statusMessage = computed(() => {
  const key = isLongPause.value ? 'pause' : timeSlot.value
  return STATUS[key][userLang.value]
})
const shortStatusMessage = computed(() => userLang.value === 'es' ? 'Disponible' : 'Available')

// === Click → scroll to #contact (via Lenis if available) ===
function onPillClick() {
  const el = document.getElementById('contact')
  if (el) lenisScrollTo(el)
}
</script>

<template>
  <div class="about-portrait-live relative h-full w-full" :aria-label="alt" role="img">
    <div class="relative h-full w-full overflow-hidden rounded-2xl bg-surface">
      <NuxtImg
        :src="src"
        :alt="alt"
        sizes="sm:100vw md:600px"
        densities="1x 2x"
        width="1264"
        height="843"
        loading="lazy"
        format="avif,webp"
        class="absolute inset-0 h-full w-full object-cover object-center"
      />

      <!-- Subtle top + bottom gradients for pill readability -->
      <div class="pointer-events-none absolute inset-x-0 top-0 h-32 bg-linear-to-b from-black/35 to-transparent" />
      <div class="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-black/40 to-transparent" />

      <!-- Top-right: Smart status pill (clickable, scrolls to #contact) -->
      <button
        type="button"
        class="group absolute right-4 top-4 flex cursor-pointer items-center gap-2 rounded-full bg-black/35 px-3 py-1.5 font-mono text-xs text-white backdrop-blur-md ring-1 ring-white/10 transition-colors hover:bg-black/55"
        :aria-label="statusMessage"
        @click="onPillClick"
      >
        <span class="relative flex h-2 w-2 shrink-0" aria-hidden="true">
          <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
          <span class="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
        </span>
        <Transition name="status" mode="out-in">
          <span :key="statusMessage" class="whitespace-nowrap tracking-wide">
            <span class="sm:hidden">{{ shortStatusMessage }}</span>
            <span class="hidden sm:inline">{{ statusMessage }}</span>
          </span>
        </Transition>
        <span class="text-white/55 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">→</span>
      </button>

      <!-- Bottom-left: Time + city -->
      <div class="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-black/35 px-3 py-1.5 font-mono text-xs text-white backdrop-blur-md ring-1 ring-white/10">
        <span class="text-white/60" aria-hidden="true">⏱</span>
        <span class="tabular-nums">{{ localTime || '--:--' }}</span>
        <span class="text-white/40">·</span>
        <span class="text-white/85">{{ city }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.status-enter-active,
.status-leave-active {
  transition: opacity 0.35s ease, transform 0.35s ease;
}

.status-enter-from {
  opacity: 0;
  transform: translateY(4px);
}

.status-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
