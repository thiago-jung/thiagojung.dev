// /src/app/[locale]/layout.tsx
// DECISÃO: This is the real HTML root — fonts, lang, providers, analytics.
// generateStaticParams OBRIGATÓRIO — sem isso, todas as rotas dão 404.

import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Toaster } from 'sonner'

import { fontVariables } from '@/lib/fonts'
import { SITE } from '@/constants/site'
import { SUPPORTED_LOCALES, type Locale } from '@/types'

import '@/styles/globals.css'

// ── Static params: tells Next.js which [locale] values are valid ──
export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }))
}

// ── Root metadata (template for all pages) ──
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  return {
    metadataBase: new URL(SITE.url),
    title: {
      template: `%s · ${SITE.name}`,
      default:
        locale === 'pt-BR'
          ? `${SITE.name} — Cientista de Dados & Game Dev`
          : `${SITE.name} — Data Scientist & Game Developer`,
    },
    description: SITE.description[locale],
    robots: { index: true, follow: true },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params
  const messages = await getMessages()

  return (
    <html lang={locale} className={fontVariables} suppressHydrationWarning>
      <body className="bg-base text-text-primary antialiased">
        {/* A11Y: Skip link — first focusable element */}
        <a href="#main-content" className="skip-link">
          {locale === 'pt-BR' ? 'Ir para o conteúdo principal' : 'Skip to main content'}
        </a>

        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>

        {/* Toast notifications (Sonner) */}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-text-primary)',
              fontFamily: 'var(--font-body)',
            },
          }}
        />

        {/* Analytics — only loads in production */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
