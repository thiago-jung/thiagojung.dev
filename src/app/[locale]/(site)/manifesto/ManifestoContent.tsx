// /src/app/[locale]/(site)/manifesto/ManifestoContent.tsx
'use client'

import { useTranslations } from 'next-intl'
import { motion, useReducedMotion } from 'framer-motion'

import { cn } from '@/lib/utils'
import { sectionReveal, staggerContainer, fadeSlideUp } from '@/lib/animation-variants'
import type { Locale } from '@/types'

const SECTIONS = ['physics', 'karate', 'games', 'convergence'] as const

const SECTION_ICONS: Record<string, string> = {
  physics: '∫',
  karate: '道',
  games: '▶',
  convergence: '∞',
}

interface ManifestoContentProps {
  locale: Locale
}

export function ManifestoContent({ locale }: ManifestoContentProps) {
  const t = useTranslations('manifesto.page.sections')
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      variants={prefersReducedMotion ? undefined : staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-5%' }}
      className="space-y-16"
    >
      {SECTIONS.map((key, index) => (
        <motion.section
          key={key}
          variants={prefersReducedMotion ? undefined : sectionReveal}
          className={cn(
            'relative pl-8 md:pl-12',
            'border-l-2',
            key === 'karate' ? 'border-warm/40' : 'border-border'
          )}
        >
          {/* Section number + icon */}
          <div className="absolute -left-4 top-0 w-8 h-8 rounded-full bg-base border border-border flex items-center justify-center">
            <span
              className={cn(
                'text-sm font-mono',
                key === 'karate' ? 'text-warm' : 'text-accent'
              )}
              aria-hidden="true"
            >
              {SECTION_ICONS[key]}
            </span>
          </div>

          <h2
            className={cn(
              'font-display font-bold text-2xl md:text-3xl tracking-tight mb-4',
              key === 'karate' ? 'text-warm' : 'text-text-primary'
            )}
          >
            {t(`${key}.title`)}
          </h2>

          <p className="text-text-secondary text-base leading-relaxed max-w-2xl">
            {t(`${key}.text`)}
          </p>
        </motion.section>
      ))}
    </motion.div>
  )
}
