// /src/app/[locale]/error.tsx
'use client'

// Error boundaries MUST be client components in Next.js.
// This catches rendering errors in any child route.

import { useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { AlertTriangle } from 'lucide-react'

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const t = useTranslations('error')

  useEffect(() => {
    console.error('[ErrorBoundary]', error)
  }, [error])

  return (
    <div
      className={cn(
        'min-h-screen flex flex-col items-center justify-center',
        'px-5 md:px-8 lg:px-16 text-center'
      )}
    >
      <AlertTriangle
        size={40}
        className="text-error mb-6"
        aria-hidden="true"
      />
      <h1 className="font-display font-extrabold text-3xl tracking-tight mb-3">
        {t('headline')}
      </h1>
      <p className="text-text-secondary text-base mb-8 max-w-md">
        {t('description')}
      </p>
      <Button onClick={reset} variant="outline" size="md">
        {t('cta')}
      </Button>
    </div>
  )
}
