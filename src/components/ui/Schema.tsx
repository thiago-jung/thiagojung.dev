// /src/components/ui/Schema.tsx
// DECISÃO: Server component — renders JSON-LD script tags.
// Schema.org structured data for SEO.

import { SITE } from '@/constants/site'
import type { Locale } from '@/types'

interface SchemaProps {
  locale: Locale
}

export function PersonSchema({ locale }: SchemaProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: SITE.author.name,
    jobTitle: SITE.author.role,
    url: SITE.url,
    email: SITE.author.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Porto Alegre',
      addressRegion: 'RS',
      addressCountry: 'BR',
    },
    sameAs: [SITE.social.github, SITE.social.linkedin],
    knowsAbout: [
      'Data Science',
      'Machine Learning',
      'Game Development',
      'Unity',
      'C#',
      'Python',
      'Next.js',
      'TypeScript',
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export function WebSiteSchema({ locale }: SchemaProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: SITE.url,
    inLanguage: locale === 'pt-BR' ? 'pt-BR' : 'en',
    author: {
      '@type': 'Person',
      name: SITE.author.name,
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export function BreadcrumbSchema({
  items,
}: {
  items: Array<{ name: string; url: string }>
}) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE.url}${item.url}`,
    })),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
