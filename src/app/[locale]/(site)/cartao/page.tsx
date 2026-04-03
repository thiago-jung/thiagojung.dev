// /src/app/[locale]/(site)/cartao/page.tsx
// NOTA: Esta rota tem navbar oculta via NAVBAR_HIDDEN_ROUTES,
// mas como está dentro do (site) route group, o layout wrapper still applies.
// Solução alternativa: criar um layout.tsx dentro de /cartao que esconde a nav.
// Por enquanto, usamos o layout padrão — a navbar pode ser escondida
// via CSS ou via lógica no SiteLayout em iteração futura.

import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'

import { cn } from '@/lib/utils'
import { SITE } from '@/constants/site'
import type { Locale } from '@/types'
import { CardPageClient } from './CardPageClient'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'metadata.card' })

  return {
    title: t('title'),
    description: t('description'),
    openGraph: {
      title: t('ogTitle'),
      description: t('ogDescription'),
      images: [{ url: `/api/og?locale=${locale}&page=card`, width: 1200, height: 630 }],
    },
    alternates: {
      canonical: `${SITE.url}/${locale}/${locale === 'pt-BR' ? 'cartao' : 'card'}`,
    },
  }
}

export default async function CardPage({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params

  return <CardPageClient locale={locale} />
}
