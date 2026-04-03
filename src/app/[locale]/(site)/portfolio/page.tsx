// /src/app/[locale]/(site)/portfolio/page.tsx

import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'

import { cn } from '@/lib/utils'
import { SITE } from '@/constants/site'
import { BreadcrumbSchema } from '@/components/ui/Schema'
import { Badge } from '@/components/ui/Badge'
import { PortfolioGrid } from '@/components/sections/PortfolioGrid'
import type { Locale } from '@/types'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'metadata.portfolio' })

  return {
    title: t('title'),
    description: t('description'),
    openGraph: {
      title: t('ogTitle'),
      description: t('ogDescription'),
      images: [{ url: `/api/og?locale=${locale}&page=portfolio`, width: 1200, height: 630 }],
    },
    alternates: {
      canonical: `${SITE.url}/${locale}/portfolio`,
      languages: {
        'pt-BR': `${SITE.url}/pt-BR/portfolio`,
        en: `${SITE.url}/en/portfolio`,
      },
    },
  }
}

export default async function PortfolioPage({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params

  const breadcrumbs = [
    { name: locale === 'pt-BR' ? 'Início' : 'Home', url: `/${locale}` },
    { name: locale === 'pt-BR' ? 'Portfólio' : 'Portfolio', url: `/${locale}/portfolio` },
  ]

  return (
    <>
      <BreadcrumbSchema items={breadcrumbs} />

      <div className="pt-32 pb-8 px-5 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <Badge variant="neutral" size="sm" className="mb-4">
            {locale === 'pt-BR' ? 'PORTFÓLIO' : 'PORTFOLIO'}
          </Badge>
          <h1
            className={cn(
              'font-display font-extrabold tracking-[-0.04em] leading-tight',
              'text-[clamp(2rem,6vw,4rem)]'
            )}
          >
            {locale === 'pt-BR'
              ? 'Projetos que resolvem problemas reais'
              : 'Projects that solve real problems'}
          </h1>
        </div>
      </div>

      <PortfolioGrid locale={locale} />
    </>
  )
}
