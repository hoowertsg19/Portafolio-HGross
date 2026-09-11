export function useSeo(options: {
  title?: string
  description?: string
  image?: string
  url?: string
}) {
  const route = useRoute()
  const { t, locale } = useI18n()
  const config = useRuntimeConfig()
  const siteUrl = config.public.siteUrl.replace(/\/$/, '')

  const defaultImage = `${siteUrl}/images/og-image-${locale.value === 'en' ? 'en' : 'es'}.jpg`

  const defaults = {
    title: t('seo.title'),
    description: t('seo.description'),
    image: defaultImage,
  }

  const title = options.title || defaults.title
  const description = options.description || defaults.description
  const image = options.image?.startsWith('http') ? options.image : `${siteUrl}${options.image || defaultImage.replace(siteUrl, '')}`
  const canonicalUrl = options.url || `${siteUrl}${route.path}`

  // Strip the `/en` prefix to derive the locale-neutral path,
  // so hreflang variants point to the correct URL on either locale.
  const neutralPath = route.path.replace(/^\/en(?=\/|$)/, '') || '/'
  const esHref = `${siteUrl}${neutralPath}`
  const enHref = `${siteUrl}/en${neutralPath === '/' ? '' : neutralPath}`

  const isEn = locale.value === 'en'

  useHead({
    title,
    link: [
      { rel: 'canonical', href: canonicalUrl },
      { rel: 'alternate', hreflang: 'es', href: esHref },
      { rel: 'alternate', hreflang: 'en', href: enHref },
      { rel: 'alternate', hreflang: 'x-default', href: esHref },
    ],
    meta: [
      { name: 'description', content: description },
      { name: 'robots', content: 'index, follow, max-image-preview:large' },
      { property: 'og:type', content: 'website' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:image', content: image },
      { property: 'og:url', content: canonicalUrl },
      { property: 'og:site_name', content: 'Hoowerts Gross' },
      { property: 'og:locale', content: isEn ? 'en_US' : 'es_ES' },
      { property: 'og:locale:alternate', content: isEn ? 'es_ES' : 'en_US' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: image },
    ],
  })
}
