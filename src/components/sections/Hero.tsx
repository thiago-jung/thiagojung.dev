// /src/components/sections/Hero.tsx
'use client'

// DECISÃO: Client component for Framer Motion animations.
// Headline uses per-word reveal, not per-line, for more dramatic timing.

import { useTranslations } from 'next-intl'
import { motion, useReducedMotion } from 'framer-motion'

import { cn } from '@/lib/utils'
import {
  heroContainer,
  heroWord,
  heroBadge,
  heroSubheadline,
  heroCTAs,
} from '@/lib/animation-variants'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import type { Locale } from '@/types'
import { Link } from '@/i18n/navigation'

interface HeroProps {
  locale: Locale
}

/** Split text into words, wrapping each in a motion span */
function AnimatedHeadline({
  text,
  isAccent = false,
}: {
  text: string
  isAccent?: boolean
}) {
  const words = text.split(' ')
  return (
    <span className="flex flex-wrap gap-x-[0.3em]">
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="overflow-hidden inline-block">
          <motion.span
            variants={heroWord}
            className={cn(
              'inline-block',
              isAccent && 'text-accent'
            )}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export function Hero({ locale }: HeroProps) {
  const t = useTranslations('hero')
  const prefersReducedMotion = useReducedMotion()

  const MotionWrapper = prefersReducedMotion ? 'div' : motion.div

  return (
    <section
      className={cn(
        'grain relative min-h-screen flex flex-col justify-center',
        'px-5 md:px-8 lg:px-16 pt-24 pb-16 md:pb-20'
      )}
      aria-labelledby="hero-headline"
    >
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[44%] -z-10 h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(43,127,255,0.32)_0%,rgba(43,127,255,0.14)_35%,rgba(43,127,255,0)_70%)] blur-2xl"
          animate={prefersReducedMotion ? undefined : { scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] }}
          transition={prefersReducedMotion ? undefined : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        />

        <MotionWrapper
          {...(!prefersReducedMotion && {
            variants: heroContainer,
            initial: 'hidden',
            animate: 'visible',
          })}
          className="max-w-5xl"
        >
          <div>
            <motion.div variants={prefersReducedMotion ? undefined : heroBadge} className="mb-7">
              <Badge variant="default" size="md">{t('badge')}</Badge>
            </motion.div>

            {/* Headline — per-word reveal */}
            <h1
              id="hero-headline"
              className={cn(
                'font-display font-extrabold tracking-[-0.04em] leading-[0.96]',
                'text-[clamp(2.1rem,7.5vw,4.8rem)]',
                'mb-5'
              )}
            >
              <AnimatedHeadline text={t('headline.line1')} />
              <AnimatedHeadline text={t('headline.line2')} isAccent />
            </h1>

            <motion.p
              variants={prefersReducedMotion ? undefined : heroSubheadline}
              className={cn(
                'text-text-secondary text-lg md:text-xl',
                'max-w-xl leading-relaxed',
                'mb-8'
              )}
            >
              {t('subheadline')}
            </motion.p>

            <motion.div
              variants={prefersReducedMotion ? undefined : heroCTAs}
              className="flex flex-wrap gap-4"
            >
              <Link href="/portfolio" locale={locale}>
                <Button variant="primary" size="lg">
                  {t('cta.primary')}
                </Button>
              </Link>
              <Link href="/cartao" locale={locale}>
                <Button variant="outline" size="lg">
                  {t('cta.secondary')}
                </Button>
              </Link>
            </motion.div>
          </div>
        </MotionWrapper>
      </div>
    </section>
  )
}
