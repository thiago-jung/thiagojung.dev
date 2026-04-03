// /src/app/sitemap.ts
// Sitemap dinâmico multi-locale — gera URLs para todas as rotas e locales.

import type { MetadataRoute } from 'next'
import { SITE } from '@/constants/site'
import { PROJECT_SLUGS, SUPPORTED_LOCALES } from '@/types'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE.url

  const staticRoutes = ['', '/manifesto', '/portfolio']
  const cardRoutes: Record<string, string> = {
    'pt-BR': '/cartao',
    en: '/card',
  }

  const entries: MetadataRoute.Sitemap = []

  // Static pages per locale
  for (const locale of SUPPORTED_LOCALES) {
    for (const route of staticRoutes) {
      entries.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: route === '' ? 'weekly' : 'monthly',
        priority: route === '' ? 1.0 : 0.8,
        alternates: {
          languages: Object.fromEntries(
            SUPPORTED_LOCALES.map((l) => [l, `${baseUrl}/${l}${route}`])
          ),
        },
      })
    }

    // Card page (localized URL)
    entries.push({
      url: `${baseUrl}/${locale}${cardRoutes[locale]}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    })

    // Project detail pages
    for (const slug of PROJECT_SLUGS) {
      entries.push({
        url: `${baseUrl}/${locale}/portfolio/${slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
        alternates: {
          languages: Object.fromEntries(
            SUPPORTED_LOCALES.map((l) => [
              l,
              `${baseUrl}/${l}/portfolio/${slug}`,
            ])
          ),
        },
      })
    }
  }

  return entries
}
