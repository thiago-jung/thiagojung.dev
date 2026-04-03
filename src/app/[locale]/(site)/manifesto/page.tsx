// /src/app/[locale]/(site)/manifesto/page.tsx

import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'

import { cn } from '@/lib/utils'
import { SITE } from '@/constants/site'
import { BreadcrumbSchema } from '@/components/ui/Schema'
import { Badge } from '@/components/ui/Badge'
import type { Locale } from '@/types'
import { ManifestoContent } from './ManifestoContent'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'metadata.manifesto' })

  return {
    title: t('title'),
    description: t('description'),
    openGraph: {
      title: t('ogTitle'),
      description: t('ogDescription'),
      images: [{ url: `/api/og?locale=${locale}&page=manifesto`, width: 1200, height: 630 }],
    },
    alternates: {
      canonical: `${SITE.url}/${locale}/manifesto`,
      languages: {
        'pt-BR': `${SITE.url}/pt-BR/manifesto`,
        en: `${SITE.url}/en/manifesto`,
      },
    },
  }
}

export default async function ManifestoPage({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'manifesto.page' })

  const breadcrumbs = [
    { name: locale === 'pt-BR' ? 'Início' : 'Home', url: `/${locale}` },
    { name: t('title'), url: `/${locale}/manifesto` },
  ]

  return (
    <>
      <BreadcrumbSchema items={breadcrumbs} />

      <article className={cn('px-5 md:px-8 lg:px-16 pt-32 pb-24 md:pb-32')}>
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <header className="mb-16">
            <Badge variant="warm" size="sm" className="mb-6">
              {t('title').toUpperCase()}
            </Badge>
            <h1
              className={cn(
                'font-display font-extrabold tracking-[-0.04em] leading-none',
                'text-[clamp(2.5rem,7vw,5rem)]',
                'text-warm mb-6'
              )}
            >
              {t('title')}
            </h1>
            <p className="text-text-secondary text-xl leading-relaxed">
              {t('subtitle')}
            </p>
          </header>

          {/* Intro */}
          <p className="text-text-primary text-lg leading-relaxed mb-16 max-w-2xl">
            {t('intro')}
          </p>

          {/* Sections — animated on client */}
          <ManifestoContent locale={locale} />
        </div>
      </article>
    </>
  )
}
