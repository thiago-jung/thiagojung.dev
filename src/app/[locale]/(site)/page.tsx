// /src/app/[locale]/(site)/page.tsx
// COMPOSIÇÃO DA HOMEPAGE — 5 seções em ordem narrativa:
// 1. HOOK (Hero) → 2. PROPOSTA (Portfolio) → 3. PROVA (Metrics)
// 4. HUMANO (Manifesto teaser) → 5. CONVERSÃO (CTA)

import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'

import { Hero } from '@/components/sections/Hero'
import { PortfolioGrid } from '@/components/sections/PortfolioGrid'
import { Proof } from '@/components/sections/Proof'
import { ManifestoTeaser } from '@/components/sections/ManifestoTeaser'
import { CTASection } from '@/components/sections/CTASection'
import { PersonSchema, WebSiteSchema } from '@/components/ui/Schema'
import { SITE } from '@/constants/site'
import type { Locale } from '@/types'

// ── Metadata (localized, dynamic) ──
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'metadata.home' })

  return {
    title: { absolute: t('title') },
    description: t('description'),
    openGraph: {
      title: t('ogTitle'),
      description: t('ogDescription'),
      images: [
        {
          url: `/api/og?locale=${locale}&page=home`,
          width: 1200,
          height: 630,
        },
      ],
      locale: locale === 'pt-BR' ? 'pt_BR' : 'en_US',
      alternateLocale: locale === 'pt-BR' ? ['en_US'] : ['pt_BR'],
      type: 'website',
    },
    alternates: {
      canonical: `${SITE.url}/${locale}`,
      languages: {
        'pt-BR': `${SITE.url}/pt-BR`,
        en: `${SITE.url}/en`,
      },
    },
  }
}

// ── Page Component ──
export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params

  return (
    <>
      {/* Schema.org structured data */}
      <PersonSchema locale={locale} />
      <WebSiteSchema locale={locale} />

      {/* 1. HOOK */}
      <Hero locale={locale} />

      {/* 2. PROPOSTA */}
      <PortfolioGrid locale={locale} />

      {/* 3. PROVA */}
      <Proof locale={locale} />

      {/* 4. HUMANO — ruptura cromática (accent → warm) */}
      <ManifestoTeaser locale={locale} />

      {/* 5. CONVERSÃO */}
      <CTASection locale={locale} />
    </>
  )
}
