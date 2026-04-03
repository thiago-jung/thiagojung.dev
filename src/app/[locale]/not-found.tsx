// /src/app/[locale]/not-found.tsx
// DECISÃO: Uses terminal aesthetic to stay on-brand.
// Not a client component — no interactivity needed beyond a link.

import { getLocale, getTranslations } from 'next-intl/server'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/types'

export default async function NotFound() {
  const locale = (await getLocale()) as Locale
  const t = await getTranslations({ locale, namespace: 'notFound' })

  return (
    <div
      className={cn(
        'min-h-screen flex flex-col items-center justify-center',
        'px-5 md:px-8 lg:px-16 text-center'
      )}
    >
      {/* Terminal-style 404 */}
      <div className="mb-8">
        <p className="font-mono text-xs text-text-tertiary mb-2">
          $ find . -name &quot;page&quot;
        </p>
        <h1
          className={cn(
            'font-mono text-[clamp(4rem,15vw,10rem)] font-bold leading-none',
            'text-accent/20'
          )}
        >
          {t('title')}
        </h1>
      </div>

      <h2 className="font-display font-bold text-2xl tracking-tight mb-3">
        {t('headline')}
      </h2>
      <p className="text-text-secondary text-base mb-8 max-w-md">
        {t('description')}
      </p>

      <Link href="/" locale={locale}>
        <Button variant="outline" size="md">
          {t('cta')}
        </Button>
      </Link>
    </div>
  )
}
