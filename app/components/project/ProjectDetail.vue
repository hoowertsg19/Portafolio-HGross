<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Project } from '~/types'

const props = defineProps<{ project: Project }>()

const { t, te } = useI18n()
const localePath = useLocalePath()

const i18nKey = (suffix: string) => `projects.items.${props.project.slug}.${suffix}`

const hasContextText = computed(() => te(i18nKey('longDescription')))
const hasApproachText = computed(() => te(i18nKey('approach')))
const hasResultText = computed(() => te(i18nKey('result')))
const hasStackNote = computed(() => te(i18nKey('stackNote')))

const takeaways = computed(() =>
  props.project.takeawaysCount
    ? Array.from({ length: props.project.takeawaysCount }, (_, i) => t(i18nKey(`takeaway${i + 1}`)))
    : [],
)
const hasApproachContent = computed(() => hasApproachText.value || takeaways.value.length > 0)

const accent = computed(() => props.project.accentColor ?? 'var(--color-primary)')

// The carousel cover can differ from the screenshots inside the case study.
const bodyImages = computed(() => {
  if (props.project.heroImage) return props.project.images
  if (props.project.images.length === 1) return props.project.images
  const cover = props.project.images.find(i => i.cover)
  if (!cover) return props.project.images
  return props.project.images.filter(i => i !== cover || i.captionKey)
})

const activeImage = ref(0)
const hasGallery = computed(() => !!props.project.gallerySize && bodyImages.value.length > 1)
const visibleImages = computed(() => hasGallery.value
  ? bodyImages.value.slice(activeImage.value, activeImage.value + 1)
  : bodyImages.value)

watch(() => props.project.slug, () => { activeImage.value = 0 })

const bodyEl = ref<HTMLElement | null>(null)
let ctx: gsap.Context | null = null

onMounted(() => {
  if (!bodyEl.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  gsap.registerPlugin(ScrollTrigger)

  ctx = gsap.context(() => {
    // Reveal each section on scroll
    const sections = bodyEl.value!.querySelectorAll('.project-section')
    sections.forEach((section) => {
      const num = section.querySelector('.project-section-num')
      const title = section.querySelector('.project-section-title')
      const rule = section.querySelector('.project-section-rule')
      const body = section.querySelectorAll('.project-section-body > *')

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      })
      if (num) tl.from(num, { y: 24, opacity: 0, duration: 0.5, ease: 'power3.out' })
      if (rule) tl.from(rule, { scaleX: 0, transformOrigin: 'left', duration: 0.6, ease: 'power3.out' }, '-=0.3')
      if (title) tl.from(title, { y: 28, opacity: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4')
      if (body.length) tl.from(body, { y: 24, opacity: 0, duration: 0.5, stagger: 0.08, ease: 'power3.out' }, '-=0.4')
    })

  }, bodyEl.value)
})

onUnmounted(() => {
  ctx?.revert()
})
</script>

<template>
  <article class="project-page" :style="{ '--project-accent': accent }">
    <!-- Top bar: back button (sticky-ish above hero) -->
    <div class="project-topbar">
      <NuxtLink
        class="project-back group/back"
        :aria-label="t('projects.back')"
        data-cursor-hover
        :to="localePath('/#projects')"
      >
        <IconsArrowLeft aria-hidden="true" class="h-4.5 w-4.5 transition-transform duration-300 group-hover/back:-translate-x-1" />
        <span>{{ t('projects.back') }}</span>
      </NuxtLink>

      <span v-if="project.agency" class="project-topbar-agency">
        {{ t('projects.madeWithAgency') }}
        <a
          :href="project.agency.url"
          target="_blank"
          rel="noopener"
          data-cursor-hover
        >
          {{ project.agency.name }}
        </a>
      </span>
    </div>

    <!-- Cinematic hero -->
    <ProjectHero :project="project" />

    <!-- Big animated stats band (only if project has stats) -->
    <ProjectStats v-if="project.stats?.length" :project="project" />

    <!-- Body: 2-col layout with section numbers + scroll reveals -->
    <div ref="bodyEl" class="project-body-wrapper">
      <div class="project-layout">
        <!-- IMAGES -->
        <div v-if="bodyImages.length" class="project-images min-w-0 space-y-6">
          <div v-if="hasGallery" class="flex items-center justify-between gap-3 text-sm">
            <span class="text-muted-foreground">{{ t(i18nKey('galleryLabel')) }}</span>
            <span class="shrink-0 tabular-nums" aria-live="polite">{{ activeImage + 1 }} / {{ bodyImages.length }}</span>
          </div>
          <figure
            v-for="(img, idx) in visibleImages"
            :key="img.src"
          >
            <a
              :href="img.src"
              target="_blank"
              rel="noopener"
              class="project-body-image cursor-zoom-in overflow-hidden rounded-2xl shadow-lg ring-1 ring-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-4"
              :class="project.isMobile ? 'flex justify-center bg-surface/30 p-3 md:p-8' : 'block'"
            >
              <NuxtImg
                :src="img.src"
                sizes="sm:100vw md:50vw lg:600px"
                :alt="img.captionKey ? t(i18nKey(img.captionKey)) : t('projects.imageAlt', { project: project.title, n: idx + 1, tech: project.technologies.slice(0, 2).join(', ') })"
                loading="lazy"
                :class="project.isMobile ? 'h-[48svh] w-auto max-w-full rounded-2xl object-contain md:h-[min(55svh,560px)]' : 'block h-auto w-full rounded-xl'"
                :width="project.gallerySize?.width"
                :height="project.gallerySize?.height"
              />
              <span class="sr-only">{{ t('projects.enlarge') }}</span>
            </a>
            <figcaption v-if="img.captionKey" class="mt-3 text-sm text-muted-foreground">
              {{ t(i18nKey(img.captionKey)) }}
              <a v-if="hasGallery" :href="img.src" target="_blank" rel="noopener" class="ml-1 whitespace-nowrap text-foreground underline underline-offset-4">
                {{ t('projects.enlarge') }} ↗
              </a>
            </figcaption>
          </figure>
          <div v-if="hasGallery" class="grid grid-cols-4 gap-2 sm:gap-3" role="group" :aria-label="t(i18nKey('galleryLabel'))">
            <button
              v-for="(img, index) in bodyImages"
              :key="img.src"
              type="button"
              :aria-pressed="activeImage === index"
              class="cursor-pointer rounded-lg text-xs focus-visible:outline-2 focus-visible:outline-offset-4 sm:text-sm"
              @click="activeImage = index"
            >
              <NuxtImg
                :src="img.src"
                alt=""
                width="240"
                loading="lazy"
                class="mx-auto mb-2 w-full rounded-lg ring-offset-2 ring-offset-background"
                :class="[project.isMobile && 'max-w-14 object-contain', activeImage === index ? 'ring-2 ring-foreground' : 'opacity-70 hover:opacity-100']"
                :style="{ aspectRatio: `${project.gallerySize?.width} / ${project.gallerySize?.height}` }"
              />
              {{ t(i18nKey(`views.${img.captionKey}`)) }}
            </button>
          </div>
        </div>

        <!-- TEXT -->
        <div class="project-text space-y-12 lg:space-y-14">
          <!-- 01 — Contexte -->
          <section v-if="hasContextText" id="section-context" class="project-section">
            <div class="project-section-num font-mono text-xs tracking-[0.3em]" aria-hidden="true" :style="{ color: accent }">
              01
            </div>
            <h2 class="project-section-title text-balance mt-2 font-display text-2xl font-bold leading-tight text-foreground lg:text-3xl">
              {{ t('projects.contextLabel') }}
            </h2>
            <div class="project-section-rule mt-3 h-px w-12" :style="{ background: accent }" />
            <div class="project-section-body mt-6">
              <p class="text-base leading-relaxed text-foreground/85 lg:text-[17px]">
                {{ t(i18nKey('longDescription')) }}
              </p>
            </div>
          </section>

          <!-- 02 — Mon approche -->
          <section v-if="hasApproachContent" id="section-approach" class="project-section">
            <div class="project-section-num font-mono text-xs tracking-[0.3em]" aria-hidden="true" :style="{ color: accent }">
              02
            </div>
            <h2 class="project-section-title text-balance mt-2 font-display text-2xl font-bold leading-tight text-foreground lg:text-3xl">
              {{ t('projects.approachLabel') }}
            </h2>
            <div class="project-section-rule mt-3 h-px w-12" :style="{ background: accent }" />
            <div class="project-section-body mt-6">
              <p v-if="hasApproachText" class="text-base leading-relaxed text-foreground/85 lg:text-[17px]">
                {{ t(i18nKey('approach')) }}
              </p>
              <ul v-if="takeaways.length" class="mt-6 space-y-2.5">
                <li v-for="(item, i) in takeaways" :key="i" class="flex items-start gap-3 text-base leading-relaxed text-foreground/85 lg:text-[17px]">
                  <span class="mt-2.5 h-1 w-1 shrink-0 rounded-full" aria-hidden="true" :style="{ background: accent }" />
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>
          </section>

          <!-- 03 — Stack -->
          <section id="section-stack" class="project-section">
            <div class="project-section-num font-mono text-xs tracking-[0.3em]" aria-hidden="true" :style="{ color: accent }">
              03
            </div>
            <h2 class="project-section-title text-balance mt-2 font-display text-2xl font-bold leading-tight text-foreground lg:text-3xl">
              {{ t('projects.stackLabel') }}
            </h2>
            <div class="project-section-rule mt-3 h-px w-12" :style="{ background: accent }" />
            <div class="project-section-body mt-6">
              <p v-if="hasStackNote" class="text-base leading-relaxed text-foreground/85 lg:text-[17px]">
                {{ t(i18nKey('stackNote')) }}
              </p>
              <div class="mt-6 flex flex-wrap gap-2">
                <Badge v-for="tech in project.technologies" :key="tech">
                  {{ tech }}
                </Badge>
              </div>
            </div>
          </section>

          <!-- 04 — Résultat -->
          <section v-if="hasResultText" id="section-result" class="project-section">
            <div class="project-section-num font-mono text-xs tracking-[0.3em]" aria-hidden="true" :style="{ color: accent }">
              04
            </div>
            <h2 class="project-section-title text-balance mt-2 font-display text-2xl font-bold leading-tight text-foreground lg:text-3xl">
              {{ t('projects.resultLabel') }}
            </h2>
            <div class="project-section-rule mt-3 h-px w-12" :style="{ background: accent }" />
            <div class="project-section-body mt-6">
              <p class="text-base leading-relaxed text-foreground/85 lg:text-[17px]">
                {{ t(i18nKey('result')) }}
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>

    <section v-if="project.demoVideo" id="qa" class="mx-auto grid max-w-7xl items-center gap-8 px-4 pt-6 pb-20 md:px-8 nav:pt-28 lg:grid-cols-[2fr_3fr] lg:gap-14">
      <div>
        <span class="section-label">{{ t('projects.qaLabel') }}</span>
        <h2 class="mt-4 font-display text-3xl font-bold sm:text-4xl">{{ t(i18nKey('qaTitle')) }}</h2>
        <p class="mt-4 leading-relaxed text-muted-foreground">{{ t(i18nKey('qaSetup')) }}</p>
        <dl class="mt-6">
          <div v-for="payment in ['exact', 'change']" :key="payment" class="flex flex-wrap justify-between gap-2 border-t border-foreground/15 py-4">
            <dt>{{ t(i18nKey(`qa.${payment}.input`)) }}</dt>
            <dd class="font-semibold tabular-nums">{{ t(i18nKey(`qa.${payment}.output`)) }}</dd>
          </div>
        </dl>
      </div>
      <figure>
        <video
          :src="project.demoVideo"
          :poster="bodyImages[0]?.src"
          controls
          playsinline
          preload="none"
          width="1512"
          height="1000"
          class="w-full rounded-2xl ring-1 ring-foreground/10"
          :aria-label="t(i18nKey('qaTitle'))"
          aria-describedby="demo-caption"
        />
        <figcaption id="demo-caption" class="mt-3 text-sm text-muted-foreground">{{ t(i18nKey('qaCaption')) }}</figcaption>
      </figure>
    </section>

    <!-- Footer nav -->
    <ProjectFooterNav :slug="project.slug" />
  </article>
</template>
