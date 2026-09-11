<script setup lang="ts">
import { projects } from '~/data/projects'

const { t } = useI18n()
const route = useRoute()
const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl.replace(/\/$/, '')
const project = computed(() =>
  projects.find(p => p.slug === route.params.slug)
)

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found' })
}

const coverSrc = project.value.images.find(i => i.cover)?.src || project.value.images[0]?.src

useSeo({
  title: `${project.value.title} — Hoowerts Gross`,
  description: t(`projects.items.${project.value.slug}.description`),
  image: coverSrc,
})

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CreativeWork',
            'name': project.value.title,
            'description': t(`projects.items.${project.value.slug}.description`),
            'image': coverSrc ? `${siteUrl}${coverSrc}` : undefined,
            'url': `${siteUrl}/projets/${project.value.slug}`,
            'author': {
              '@type': 'Person',
              '@id': `${siteUrl}/#person`,
              'name': 'Hoowerts Gross',
              'url': siteUrl,
            },
            'keywords': project.value.technologies.join(', '),
          },
          {
            '@type': 'BreadcrumbList',
            'itemListElement': [
              {
                '@type': 'ListItem',
                'position': 1,
                'name': t('nav.home'),
                'item': siteUrl,
              },
              {
                '@type': 'ListItem',
                'position': 2,
                'name': t('nav.projects'),
                'item': `${siteUrl}/#projects`,
              },
              {
                '@type': 'ListItem',
                'position': 3,
                'name': project.value.title,
                'item': `${siteUrl}/projets/${project.value.slug}`,
              },
            ],
          },
        ],
      }),
    },
  ],
})
</script>

<template>
  <div v-if="project">
    <ProjectDetail :project="project" />
    <div class="mt-20 lg:mt-32" />
    <AppContact />
  </div>
</template>
