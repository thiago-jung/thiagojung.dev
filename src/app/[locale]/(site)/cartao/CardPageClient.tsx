// /src/app/[locale]/(site)/cartao/CardPageClient.tsx
'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { QRCodeSVG } from 'qrcode.react'
import { toast } from 'sonner'
import { Download, Share2, Copy, Printer, RotateCcw } from 'lucide-react'

import { cn } from '@/lib/utils'
import { BusinessCard } from '@/components/business-card/BusinessCard'
import { Button } from '@/components/ui/Button'
import { downloadVCard } from '@/lib/vcf-generator'
import { SITE } from '@/constants/site'
import type { Locale, CardVariant, BusinessCardData } from '@/types'

interface CardPageClientProps {
  locale: Locale
}

export function CardPageClient({ locale }: CardPageClientProps) {
  const t = useTranslations('card')
  const [currentSide, setCurrentSide] = useState<CardVariant>('front')

  const CARD_DATA: BusinessCardData = {
    name: SITE.author.name,
    role: SITE.author.role,
    tagline: t('data.tagline'),
    email: SITE.author.email,
    website: SITE.author.website,
    location: SITE.author.location,
  }

  const qrUrl = `${SITE.url}/${locale}/${locale === 'pt-BR' ? 'cartao' : 'card'}`

  function handleDownloadVCard() {
    downloadVCard(CARD_DATA)
    toast.success(locale === 'pt-BR' ? 'Contato salvo!' : 'Contact saved!')
  }

  async function handleShare() {
    if (navigator.share) {
      try {
        await navigator.share({
          title: CARD_DATA.name,
          text: CARD_DATA.tagline,
          url: qrUrl,
        })
      } catch {
        // User cancelled share — not an error
      }
    } else {
      // Fallback: copy URL
      await navigator.clipboard.writeText(qrUrl)
      toast.success(t('actions.copied'))
    }
  }

  async function handleCopyEmail() {
    await navigator.clipboard.writeText(CARD_DATA.email)
    toast.success(t('actions.copied'))
  }

  function handlePrint() {
    window.print()
  }

  return (
    <div className={cn('px-5 md:px-8 lg:px-16 pt-32 pb-24 md:pb-32')}>
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1
            className={cn(
              'font-display font-extrabold tracking-[-0.03em] leading-tight',
              'text-[clamp(1.8rem,5vw,3rem)]',
              'mb-2'
            )}
          >
            {t('title')}
          </h1>
          <p className="text-text-secondary text-sm">
            {t('subtitle')}
          </p>
        </div>

        {/* Card preview — 3D flip */}
        <div className="mb-10 no-print">
          <BusinessCard
            locale={locale}
            onFlip={setCurrentSide}
          />
          <p className="text-center font-mono text-xs text-text-tertiary mt-4">
            {currentSide === 'front' ? t('front') : t('back')} ·{' '}
            {t('flip')}
          </p>
        </div>

        {/* Action buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-16 no-print">
          <Button
            variant="outline"
            size="sm"
            onClick={handleDownloadVCard}
            className="flex-col h-auto py-3 gap-1.5"
          >
            <Download size={16} aria-hidden="true" />
            <span className="text-[11px]">{t('actions.saveContact')}</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleShare}
            className="flex-col h-auto py-3 gap-1.5"
          >
            <Share2 size={16} aria-hidden="true" />
            <span className="text-[11px]">{t('actions.share')}</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleCopyEmail}
            className="flex-col h-auto py-3 gap-1.5"
          >
            <Copy size={16} aria-hidden="true" />
            <span className="text-[11px]">{t('actions.copyEmail')}</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handlePrint}
            className="flex-col h-auto py-3 gap-1.5"
          >
            <Printer size={16} aria-hidden="true" />
            <span className="text-[11px]">{t('actions.print')}</span>
          </Button>
        </div>

        {/* Enlarged QR section */}
        <div
          className={cn(
            'text-center p-8 rounded-2xl no-print',
            'border border-border bg-surface/30'
          )}
        >
          <QRCodeSVG
            value={qrUrl}
            size={140}
            bgColor="transparent"
            fgColor="#00F0B5"
            level="M"
            className="mx-auto mb-4"
          />
          <p className="font-mono text-xs text-text-tertiary">
            {t('actions.scanQR')}
          </p>
          <p className="font-mono text-xs text-accent mt-1">
            {SITE.author.website}
          </p>
        </div>
      </div>
    </div>
  )
}
