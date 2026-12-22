<script setup lang="ts">
const { locale, t } = useI18n()
const { maskReveal, staggerReveal, letterReveal, wordReveal, timelineReveal } = useScrollAnimation()

// Ongoing entries first, followed by completed milestones from newest to oldest.
const timelines = [
  { id: 'experience', entries: ['connect', 'independent', 'milla', 'andreas'] },
  { id: 'education', entries: ['uam', 'uipath', 'scrum'] },
] as const

const cvLinks = computed(() => {
  const links = {
    es: {
      href: '/pdf/Hoowerts_Gross_CV_ES.pdf',
      download: 'Hoowerts_Gross_CV_ES.pdf',
      label: t('about.cvSpanish'),
    },
    en: {
      href: '/pdf/Hoowerts_Gross_CV_EN.pdf',
      download: 'Hoowerts_Gross_CV_EN.pdf',
      label: t('about.cvEnglish'),
    },
  }

  return locale.value === 'es'
    ? [links.es, links.en]
    : [links.en, links.es]
})

if (import.meta.client && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  maskReveal('.about-image', 'down')
  letterReveal('.about-label')
  wordReveal('.about-title', 0.2)
  staggerReveal('.about-text > p', 0.15)
  for (const group of timelines) timelineReveal(`#${group.id}`)
}
</script>

<template>
  <section id="about" class="relative pb-10 pt-20 lg:pb-16 lg:pt-32">
    <!-- Glow -->
    <div class="section-glow left-1/4 top-1/2 -translate-y-1/2 bg-accent-cyan" />

    <div class="relative z-10 mx-auto max-w-[1280px] px-4 md:px-8">
      <div class="flex flex-col items-start gap-12 md:flex-row md:gap-10 lg:gap-20">
        <!-- Photo -->
        <div class="about-image relative aspect-[3/2] w-full md:sticky md:top-28 md:flex-1">
          <HomeAboutPortraitLive
            src="/images/portrait-about.jpeg"
            alt="Hoowerts Gross"
          />
        </div>

        <!-- Text -->
        <div class="about-text flex-1 space-y-6 md:max-w-[50%]">
          <span class="section-label about-label">{{ t('about.label') }}</span>
          <h2 class="section-title about-title">
            {{ t('about.title') }}
          </h2>
          <p class="text-base leading-relaxed text-muted-foreground">
            {{ t('about.p1') }}
          </p>
          <p class="text-base leading-relaxed text-muted-foreground">
            {{ t('about.p2') }}
          </p>
          <p class="text-base leading-relaxed text-muted-foreground">
            {{ t('about.p3') }}
          </p>

          <!-- Curriculum downloads -->
          <div class="about-cv rounded-2xl border border-border bg-muted/40 p-5 md:p-6">
            <span class="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {{ t('about.cvLabel') }}
            </span>
            <p class="mt-2 text-sm leading-relaxed text-muted-foreground">
              {{ t('about.cvDescription') }}
            </p>
            <div class="mt-4 flex flex-col gap-3 sm:flex-row">
              <a
                v-for="(cv, index) in cvLinks"
                :key="cv.href"
                :href="cv.href"
                :download="cv.download"
                class="group inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-center text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-300"
                :class="index === 0
                  ? 'bg-foreground text-background hover:bg-primary hover:text-white'
                  : 'border border-border text-foreground hover:border-foreground hover:bg-foreground hover:text-background'"
              >
                <IconsDownload class="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-y-0.5" />
                {{ cv.label }}
              </a>
            </div>
          </div>

          <section
            v-for="group in timelines"
            :id="group.id"
            :key="group.id"
            class="about-timeline mt-8 scroll-mt-24 border-t border-border pt-8"
            :aria-labelledby="`${group.id}-label`"
          >
            <h3 :id="`${group.id}-label`" class="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {{ t(`about.${group.id}Label`) }}
            </h3>
            <div class="relative mt-6 ml-1 pl-6">
              <div aria-hidden="true" class="timeline-line absolute left-0 top-1.5 bottom-0 w-px origin-top bg-border" />
              <ol class="space-y-6">
                <li v-for="(entry, i) in group.entries" :key="entry" class="timeline-item relative">
                  <span aria-hidden="true" class="timeline-dot absolute -left-6 top-1.5 h-2 w-2 -translate-x-1/2 rounded-full" :class="i === 0 ? 'bg-primary' : 'bg-border'" />
                  <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h4 class="text-sm font-semibold text-foreground">{{ t(`about.${entry}.company`) }}</h4>
                    <span class="shrink-0 text-xs tabular-nums text-muted-foreground">{{ t(`about.${entry}.period`) }}</span>
                  </div>
                  <p class="mt-1 text-sm text-foreground">{{ t(`about.${entry}.role`) }}</p>
                  <p class="mt-1 text-sm text-muted-foreground">{{ t(`about.${entry}.clients`) }}</p>
                </li>
              </ol>
            </div>
          </section>
        </div>
      </div>
    </div>
  </section>
</template>
