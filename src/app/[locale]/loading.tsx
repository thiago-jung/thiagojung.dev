// /src/app/[locale]/loading.tsx
// Global loading skeleton — shows while Server Components resolve.

import { getLocale, getTranslations } from 'next-intl/server'
import { cn } from '@/lib/utils'

export default async function Loading() {
  const locale = await getLocale()
  const t = await getTranslations({ locale, namespace: 'loading' })

  return (
    <div
      className={cn(
        'min-h-screen flex flex-col items-center justify-center',
        'px-5 md:px-8 lg:px-16'
      )}
      role="status"
      aria-label={t('ariaLabel')}
    >
      <div className="space-y-4 w-full max-w-md">
        {/* Pulsing bars that mimic content structure */}
        <div className="h-3 w-24 bg-surface rounded-full animate-pulse" />
        <div className="h-8 w-full bg-surface rounded-lg animate-pulse" />
        <div className="h-8 w-3/4 bg-surface rounded-lg animate-pulse" />
        <div className="h-4 w-full bg-surface/50 rounded-md animate-pulse mt-6" />
        <div className="h-4 w-5/6 bg-surface/50 rounded-md animate-pulse" />
        <div className="flex gap-3 mt-8">
          <div className="h-10 w-32 bg-surface rounded-lg animate-pulse" />
          <div className="h-10 w-32 bg-surface rounded-lg animate-pulse" />
        </div>
      </div>
      <span className="sr-only">{t('text')}</span>
    </div>
  )
}
