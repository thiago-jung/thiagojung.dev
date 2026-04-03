// /src/components/sections/Proof.tsx
'use client'

// DECISÃO: Counters animados com spring bounce no viewport.
// JetBrains Mono para todos os números — reforça credibilidade técnica.
// useInView do Framer Motion para trigger no scroll.

import { useTranslations } from 'next-intl'
import { motion, useReducedMotion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

import { cn } from '@/lib/utils'
import { fadeSlideUp, staggerContainer, counterReveal } from '@/lib/animation-variants'
import { Badge } from '@/components/ui/Badge'

interface ProofProps {
  locale: string
}

/** Animated counter that counts from 0 to target */
function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-10%' })
  const [count, setCount] = useState(0)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!isInView) return
    if (prefersReducedMotion) {
      setCount(target)
      return
    }

    const duration = 1500 // ms
    const steps = 40
    const stepDuration = duration / steps
    let current = 0

    const interval = setInterval(() => {
      current += 1
      // Ease-out: fast start, slow end
      const progress = current / steps
      const easedProgress = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(easedProgress * target))

      if (current >= steps) {
        setCount(target)
        clearInterval(interval)
      }
    }, stepDuration)

    return () => clearInterval(interval)
  }, [isInView, target, prefersReducedMotion])

  return (
    <span ref={ref} className="tabular-nums">
      {count}{suffix}
    </span>
  )
}

const METRIC_KEYS = ['mlModels', 'gameProjects', 'yearsCode', 'lighthouseScore'] as const

/** Tech stack items — labels only, no fake percentages */
const STACK_ITEMS = [
  'Python', 'scikit-learn', 'pandas', 'SQL',
  'Unity', 'C#', '.NET', 'Next.js',
  'TypeScript', 'React', 'Tailwind CSS', 'Node.js',
  'Supabase', 'Prisma', 'Docker', 'Git',
] as const

export function Proof({ locale }: ProofProps) {
  const t = useTranslations('proof')
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      className={cn('px-5 md:px-8 lg:px-16 py-24 md:py-32')}
      aria-labelledby="proof-title"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          variants={prefersReducedMotion ? undefined : fadeSlideUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10%' }}
          className="mb-16"
        >
          <Badge variant="neutral" size="sm" className="mb-4">
            {t('sectionLabel')}
          </Badge>
          <h2
            id="proof-title"
            className={cn(
              'font-display font-extrabold tracking-[-0.03em] leading-tight',
              'text-[clamp(1.8rem,5vw,3rem)]'
            )}
          >
            {t('title')}
          </h2>
        </motion.div>

        {/* Metrics grid */}
        <motion.div
          variants={prefersReducedMotion ? undefined : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-5%' }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-20"
        >
          {METRIC_KEYS.map((key) => {
            const value = parseInt(t(`metrics.${key}.value`), 10)
            const suffix = t(`metrics.${key}.suffix`)
            const label = t(`metrics.${key}.label`)

            return (
              <motion.div
                key={key}
                variants={prefersReducedMotion ? undefined : counterReveal}
                className={cn(
                  'text-center p-6 rounded-xl',
                  'border border-border bg-surface/30'
                )}
              >
                <p
                  className={cn(
                    'font-mono text-[clamp(2rem,5vw,3.5rem)] font-bold',
                    'text-accent leading-none mb-2'
                  )}
                >
                  <AnimatedCounter target={value} suffix={suffix} />
                </p>
                <p className="font-mono text-xs text-text-tertiary uppercase tracking-wider">
                  {label}
                </p>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Tech stack */}
        <motion.div
          variants={prefersReducedMotion ? undefined : fadeSlideUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10%' }}
        >
          <h3 className="font-display font-bold text-xl tracking-tight mb-6">
            {t('stackTitle')}
          </h3>
          <div className="flex flex-wrap gap-2">
            {STACK_ITEMS.map((tech) => (
              <span
                key={tech}
                className={cn(
                  'font-mono text-xs px-3 py-1.5 rounded-md',
                  'bg-white/5 text-text-secondary border border-border',
                  'hover:border-border-hover hover:text-text-primary',
                  'transition-colors duration-150'
                )}
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
