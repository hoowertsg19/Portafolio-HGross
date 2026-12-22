<script setup lang="ts">
const { t } = useI18n()
const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl.replace(/\/$/, '')

useSeo({
  title: t('seo.title'),
  description: t('seo.description'),
})

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebSite',
            '@id': `${siteUrl}/#website`,
            'name': t('seo.title'),
            'url': siteUrl,
            'description': t('seo.description'),
            'inLanguage': ['es-NI', 'en-US'],
            'publisher': { '@id': `${siteUrl}/#person` },
          },
          {
            '@type': 'Person',
            '@id': `${siteUrl}/#person`,
            'name': 'Hoowerts Gross',
            'url': siteUrl,
            'image': `${siteUrl}/images/portrait-about.jpeg`,
            'jobTitle': 'Full-stack and mobile developer',
            'description': t('seo.description'),
            'sameAs': [
              'https://www.linkedin.com/in/hoowerts-gross-558350291',
              'https://github.com/hoowertsg19',
            ],
            'knowsAbout': ['Flutter', 'Dart', 'Jetpack Compose', 'React', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'Spring Boot', 'Laravel', 'Prisma ORM', 'SQL Server', 'PostgreSQL', 'Astro', 'Supabase', 'Manual QA', 'AI-assisted development'],
            'knowsLanguage': ['es', 'en'],
            'email': 'howerts19@gmail.com',
            'telephone': '+50589322373',
            'address': {
              '@type': 'PostalAddress',
              'addressLocality': 'Masaya',
              'addressCountry': 'NI',
            },
            'workLocation': [
              { '@type': 'Place', 'name': 'Masaya' },
              { '@type': 'Place', 'name': 'Managua' },
              { '@type': 'VirtualLocation', 'name': 'Remote' },
            ],
          },
        ],
      }),
    },
  ],
})
</script>

<template>
  <div>
    <HomeHero />
    <HomeAbout />
    <LazyHomeServices />
    <LazyHomeSkills />
    <HomeProjects />
    <LazyAppContact />
  </div>
</template>
