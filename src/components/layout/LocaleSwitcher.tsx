// /src/components/layout/LocaleSwitcher.tsx
'use client'

// DECISÃO: Standalone client component for locale switching.
// Uses useLocale() ONLY here — this is the one place it's correct,
// because LocaleSwitcher doesn't receive locale from a layout.
// Actually, we DO receive locale as prop from Navbar — use that.

import { useRouter, usePathname } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'
import { Globe } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Locale } from '@/types'

interface LocaleSwitcherProps {
  locale: Locale
}

export function LocaleSwitcher({ locale }: LocaleSwitcherProps) {
  const t = useTranslations('nav.locale')
  const router = useRouter()
  const pathname = usePathname()

  const targetLocale: Locale = locale === 'pt-BR' ? 'en' : 'pt-BR'

  function handleSwitch() {
    const typedPathname = pathname as Parameters<typeof router.replace>[0]

    router.replace(
      typedPathname,
      { locale: targetLocale }
    )
  }

  return (
    <button
      onClick={handleSwitch}
      className={cn(
        'flex items-center gap-1.5 px-2.5 py-1.5 rounded-md',
        'text-xs font-mono font-medium text-text-secondary',
        'border border-border hover:border-border-hover',
        'hover:text-text-primary transition-all duration-150',
        'focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2'
      )}
      aria-label={t('switchTo')}
      title={t('switchTo')}
    >
      <Globe size={14} aria-hidden="true" className="text-text-tertiary" />
      <span>{t('current')}</span>
    </button>
  )
}
