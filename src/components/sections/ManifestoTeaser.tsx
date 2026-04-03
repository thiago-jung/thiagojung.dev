// /src/components/sections/ManifestoTeaser.tsx
'use client'

// DECISÃO: Seção de RUPTURA VISUAL — layout invertido, accent muda para âmbar.
// Esta é a "seção estranha" que o prompt exige.
// Clip-path horizontal reveal para diferenciação da coreografia.

import { useTranslations } from 'next-intl'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

import { cn } from '@/lib/utils'
import { clipRevealHorizontal, fadeSlideUp } from '@/lib/animation-variants'
import { Button } from '@/components/ui/Button'
import type { Locale } from '@/types'
import { Link } from '@/i18n/navigation'

interface ManifestoTeaserProps {
  locale: Locale
}

export function ManifestoTeaser({ locale }: ManifestoTeaserProps) {
  const t = useTranslations('manifesto')
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      className={cn(
        'relative px-5 md:px-8 lg:px-16 py-24 md:py-32',
        'overflow-hidden'
      )}
      aria-labelledby="manifesto-teaser-title"
    >
      {/* Background texture — subtle dojo wood overlay */}
      <div
        className={cn(
          'absolute inset-0 opacity-[0.04]',
          'bg-[repeating-linear-gradient(90deg,transparent,transparent_2px,rgba(245,166,35,0.15)_2px,rgba(245,166,35,0.15)_3px)]'
        )}
        aria-hidden="true"
      />

      {/* Warm accent border top */}
      <div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-warm/30 to-transparent"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto relative">
        {/* Layout: INVERTED — visual left, text right on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left: Visual element — kanji-inspired abstract */}
          <motion.div
            variants={prefersReducedMotion ? undefined : clipRevealHorizontal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-10%' }}
            className="order-2 md:order-1"
          >
            <div
              className={cn(
                'aspect-[4/5] rounded-2xl',
                'bg-elevated border border-warm/10',
                'relative overflow-hidden'
              )}
            >
              {/* Background gradient */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse at 30% 70%, rgba(245,166,35,0.06), transparent 65%)',
                }}
                aria-hidden="true"
              />

              {/* Ambient large numeral — years of practice */}
              <span
                className="absolute -left-4 -bottom-8 font-display font-extrabold leading-none tracking-tighter select-none pointer-events-none text-warm"
                style={{ fontSize: 'clamp(9rem, 22vw, 16rem)', opacity: 0.05 }}
                aria-hidden="true"
              >
                1°
              </span>

              {/* Content grid */}
              <div className="relative h-full flex flex-col justify-between p-7 md:p-8">
                {/* Top: discipline tag */}
                <div>
                  <span className="font-mono text-[9px] text-warm/60 uppercase tracking-widest">
                    {t('sectionLabel')}
                  </span>
                </div>

                {/* Middle: stat stack */}
                <div className="space-y-6">
                  <div>
                    <p
                      className="font-display font-extrabold tracking-[-0.04em] leading-none text-warm"
                      style={{ fontSize: 'clamp(2.5rem, 7vw, 4rem)' }}
                    >
                      1° DAN
                    </p>
                    <p className="font-mono text-[10px] text-text-tertiary mt-1 uppercase tracking-widest">
                      Karatê · Faixa Preta
                    </p>
                  </div>

                  <div className="w-8 h-px bg-warm/20" aria-hidden="true" />

                  <div>
                    <p
                      className="font-display font-extrabold tracking-[-0.03em] leading-none text-text-secondary"
                      style={{ fontSize: 'clamp(1.4rem, 4vw, 2rem)' }}
                    >
                      6+ anos
                    </p>
                    <p className="font-mono text-[10px] text-text-tertiary mt-1 uppercase tracking-widest">
                      Treino diário
                    </p>
                  </div>
                </div>

                {/* Bottom accent line */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-px"
                  style={{
                    background:
                      'linear-gradient(to right, rgba(245,166,35,0.4), transparent 60%)',
                  }}
                  aria-hidden="true"
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Text content */}
          <motion.div
            variants={prefersReducedMotion ? undefined : fadeSlideUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-10%' }}
            className="order-1 md:order-2"
          >
            <span className="font-mono text-xs text-warm uppercase tracking-widest mb-4 block">
              {t('sectionLabel')}
            </span>

            <h2
              id="manifesto-teaser-title"
              className={cn(
                'font-display font-extrabold tracking-[-0.04em] leading-none',
                'text-[clamp(2.5rem,6vw,4.5rem)]',
                'text-warm',
                'mb-6'
              )}
            >
              {t('teaserTitle')}
            </h2>

            <p className="text-text-secondary text-lg leading-relaxed max-w-lg mb-8">
              {t('teaserText')}
            </p>

            <Link href="/manifesto" locale={locale}>
              <Button variant="warm" size="lg" className="group">
                {t('teaserCta')}
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform duration-150"
                  aria-hidden="true"
                />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Warm accent border bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-warm/30 to-transparent"
        aria-hidden="true"
      />
    </section>
  )
}
