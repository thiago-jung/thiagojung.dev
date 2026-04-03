// /src/app/[locale]/(site)/layout.tsx
// DECISÃO: Navbar e Footer vivem aqui, NÃO no locale layout.
// Isso permite que /cartao (business card) tenha layout limpo sem nav.
// CustomCursor e FloatingElements também devem ser renderizados aqui.

import type { Locale } from '@/types'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

export default async function SiteLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params

  return (
    <>
      <Navbar locale={locale} />
      <main id="main-content" className="min-h-screen">
        {children}
      </main>
      <Footer locale={locale} />
    </>
  )
}
