// /src/components/business-card/BusinessCard.tsx
'use client'

// DECISÃO: CSS perspective + Framer Motion rotateY for 3D flip.
// backface-visibility hidden on both faces.

import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useTranslations } from 'next-intl'

import { cn } from '@/lib/utils'
import { transitions } from '@/lib/animation-variants'
import { CardFront } from './CardFront'
import { CardBack } from './CardBack'
import type { CardVariant, Locale } from '@/types'

interface BusinessCardProps {
  locale: Locale
  onFlip?: (variant: CardVariant) => void
}

export function BusinessCard({ locale, onFlip }: BusinessCardProps) {
  const [isFlipped, setIsFlipped] = useState(false)
  const prefersReducedMotion = useReducedMotion()
  const t = useTranslations('card')

  function handleFlip() {
    const next = !isFlipped
    setIsFlipped(next)
    onFlip?.(next ? 'back' : 'front')
  }

  return (
    <div
      className="w-full max-w-[400px] mx-auto cursor-pointer"
      onClick={handleFlip}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          handleFlip()
        }
      }}
      aria-label={isFlipped ? t('actions.flipToFront') : t('actions.flipToBack')}
      // CSS perspective for 3D effect
      style={{ perspective: '1200px' }}
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : transitions.springGentle
        }
        className="relative w-full"
        style={{
          transformStyle: 'preserve-3d',
          aspectRatio: '85 / 54', // Standard business card proportions
        }}
      >
        {/* Front face */}
        <div
          className="absolute inset-0"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <CardFront locale={locale} />
        </div>

        {/* Back face */}
        <div
          className="absolute inset-0"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          <CardBack locale={locale} />
        </div>
      </motion.div>
    </div>
  )
}
