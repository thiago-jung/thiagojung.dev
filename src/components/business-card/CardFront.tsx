// /src/components/business-card/CardFront.tsx
'use client'

import { useTranslations } from 'next-intl'
import { cn } from '@/lib/utils'
import { SITE } from '@/constants/site'
import type { Locale } from '@/types'

interface CardFrontProps {
  locale: Locale
}

export function CardFront({ locale }: CardFrontProps) {
  const t = useTranslations('card')

  return (
    <div
      className={cn(
        'w-full h-full rounded-2xl overflow-hidden',
        'bg-base border border-border',
        'flex flex-col justify-between p-8',
        'print-card'
      )}
    >
      {/* Top: Logo mark + name */}
      <div>
        <svg
          width="32"
          height="32"
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-accent mb-6"
          aria-hidden="true"
        >
          <rect
            x="1" y="1" width="26" height="26" rx="4"
            stroke="currentColor" strokeWidth="1.5"
          />
          <path
            d="M7 8h14M14 8v13M14 21c0-3 4-3 4-6"
            stroke="currentColor" strokeWidth="1.5"
            strokeLinecap="round" strokeLinejoin="round"
          />
        </svg>

        <h2 className="font-display font-extrabold text-2xl tracking-[-0.03em] text-text-primary mb-1">
          {SITE.author.name}
        </h2>
        <p className="font-mono text-xs text-accent tracking-wide">
          {SITE.author.role}
        </p>
      </div>

      {/* Bottom: Tagline */}
      <p className="font-body text-sm text-text-secondary leading-relaxed max-w-[240px]">
        {t('data.taglineFront')}
      </p>
    </div>
  )
}
