// /src/components/business-card/CardBack.tsx
'use client'

import { QRCodeSVG } from 'qrcode.react'
import { Mail, Globe, MapPin } from 'lucide-react'
import { useTranslations } from 'next-intl'

import { cn } from '@/lib/utils'
import { SITE } from '@/constants/site'
import type { Locale } from '@/types'

interface CardBackProps {
  locale: Locale
}

export function CardBack({ locale }: CardBackProps) {
  const t = useTranslations('card')
  const qrUrl = `${SITE.url}/${locale}/${locale === 'pt-BR' ? 'cartao' : 'card'}`

  return (
    <div
      className={cn(
        'w-full h-full rounded-2xl overflow-hidden',
        'bg-surface border border-border',
        'flex flex-col justify-between p-8',
        'print-card'
      )}
    >
      {/* Contact details */}
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <Mail size={14} className="text-accent shrink-0" aria-hidden="true" />
          <span className="font-mono text-xs text-text-primary">
            {SITE.author.email}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Globe size={14} className="text-accent shrink-0" aria-hidden="true" />
          <span className="font-mono text-xs text-text-primary">
            {SITE.author.website}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <MapPin size={14} className="text-accent shrink-0" aria-hidden="true" />
          <span className="font-mono text-xs text-text-secondary">
            {SITE.author.location}
          </span>
        </div>
      </div>

      {/* QR Code — real, not placeholder */}
      <div className="flex items-end justify-between">
        <div>
          <p className="font-mono text-[10px] text-text-tertiary mb-1">
            {t('actions.scanToAccess')}
          </p>
          <p className="font-mono text-[10px] text-text-tertiary">
            {SITE.author.website}
          </p>
        </div>

        <QRCodeSVG
          value={qrUrl}
          size={64}
          bgColor="transparent"
          fgColor="#00F0B5"
          level="M"
          className="shrink-0"
        />
      </div>
    </div>
  )
}
