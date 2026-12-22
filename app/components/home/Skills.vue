<script setup lang="ts">
import { skillCategories } from '~/data/skills'
import SkillSphere from '~/components/home/SkillSphere.vue'

const { t } = useI18n()
const localePath = useLocalePath()
const { letterReveal, wordReveal } = useScrollAnimation()

const hoveredSkill = ref<string | null>(null)

// Reveal animations for header
letterReveal('.skills-label')
wordReveal('.skills-title', 0.2)

</script>

<template>
  <section id="skills" class="relative overflow-hidden pt-10 pb-14 nav:pb-4 lg:pt-16">
    <div class="section-glow right-1/4 top-1/3 bg-accent-cyan" />

    <div class="relative z-10 mx-auto max-w-7xl px-4 md:px-8">
      <div class="skills-content flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-16 xl:gap-20">
        <!-- Left: Header + Categorized Tech Stack Columns -->
        <div class="flex-1">
          <div class="mb-10 max-w-xl">
            <span class="section-label skills-label">{{ t('skills.label') }}</span>
            <h2 class="section-title skills-title mt-4">
              {{ t('skills.title') }}
            </h2>
          </div>

          <!-- Categorized Skill Columns -->
          <div class="skills-columns-grid grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10">
            <div
              v-for="group in skillCategories"
              :key="group.category"
              class="skills-category-block"
            >
              <!-- Category Header -->
              <h3 class="mb-3.5 flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.2em] text-primary">
                <span class="h-1.5 w-1.5 rounded-full bg-primary" />
                {{ t(`skills.categories.${group.category}`) }}
              </h3>

              <!-- Skills List in Category -->
              <ul class="space-y-2.5">
                <li
                  v-for="skill in group.items"
                  :key="skill.name"
                  class="skill-item group flex items-center gap-2.5 cursor-pointer select-none py-0.5"
                  @mouseenter="hoveredSkill = skill.name"
                  @mouseleave="hoveredSkill = null"
                >
                  <span
                    class="h-1.5 w-1.5 rounded-full transition-all duration-300"
                    :class="hoveredSkill === skill.name ? 'bg-primary scale-150 shadow-[0_0_10px_var(--color-primary)]' : 'bg-muted-foreground/40 group-hover:bg-foreground/70'"
                  />
                  <span
                    class="skill-item-text text-sm transition-all duration-300 md:text-base font-medium relative"
                    :class="hoveredSkill === skill.name ? 'text-primary font-semibold translate-x-1' : 'text-muted-foreground hover:text-foreground'"
                  >
                    {{ skill.name }}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <SkillSphere v-model:active-skill="hoveredSkill" class="w-full lg:w-[500px] lg:shrink-0" />
      </div>
      <section id="ai" class="mt-14 grid gap-6 border-t border-foreground/15 pt-9 md:grid-cols-2 md:gap-12 nav:pt-28">
        <div>
          <span class="section-label">Codex</span>
          <h3 class="mt-3 text-balance font-display text-3xl font-bold sm:text-4xl">{{ t('skills.aiTitle') }}</h3>
        </div>
        <div>
          <p class="text-base leading-relaxed text-muted-foreground">{{ t('skills.aiWorkflow') }}</p>
          <NuxtLink
            :to="localePath('/projets/sistemapos-erp#qa')"
            class="mt-5 inline-flex items-center gap-2 font-semibold underline decoration-primary underline-offset-4"
          >
            {{ t('skills.qaLink') }}
            <IconsArrowTopRight class="size-4" aria-hidden="true" />
          </NuxtLink>
        </div>
      </section>
    </div>
  </section>
</template>
