// /src/components/sections/PortfolioGrid.tsx
'use client'

// DECISÃO: Bento grid assimétrico com 7 colunas virtuais.
// Cards alternam entre span-4 e span-3 para criar ritmo visual.
// Mouse-following glow via Card component.

import { useTranslations } from 'next-intl'
import { motion, useReducedMotion } from 'framer-motion'

import { cn } from '@/lib/utils'
import { staggerContainerSlow, cardReveal, fadeSlideUp } from '@/lib/animation-variants'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { PROJECTS } from '@/constants/projects'
import type { Locale } from '@/types'
import { Link } from '@/i18n/navigation'
import { ArrowUpRight } from 'lucide-react'

interface PortfolioGridProps {
  locale: Locale
}

export function PortfolioGrid({ locale }: PortfolioGridProps) {
  const t = useTranslations('portfolio')
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="portfolio"
      className={cn('px-5 md:px-8 lg:px-16 py-24 md:py-32')}
      aria-labelledby="portfolio-title"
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
            id="portfolio-title"
            className={cn(
              'font-display font-extrabold tracking-[-0.03em] leading-tight',
              'text-[clamp(1.8rem,5vw,3rem)]'
            )}
          >
            {t('title')}
          </h2>
        </motion.div>

        {/* Bento grid — asymmetric */}
        <motion.div
          variants={prefersReducedMotion ? undefined : staggerContainerSlow}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-5%' }}
          className="grid grid-cols-1 md:grid-cols-7 gap-4 md:gap-5"
        >
          {PROJECTS.map((project) => {
            const slug = project.slug
            const isLarge = project.gridSize === 'large'

            return (
              <motion.div
                key={slug}
                variants={prefersReducedMotion ? undefined : cardReveal}
                className={cn(
                  isLarge ? 'md:col-span-4' : 'md:col-span-3'
                )}
              >
                <Link
                  href={`/portfolio/${slug}` as '/'}
                  locale={locale}
                  className="block group"
                >
                  <Card glowOnHover className="p-0 overflow-hidden">
                    {/* Project thumbnail — unique visual identity per project */}
                    <div
                      className="aspect-[16/9] relative overflow-hidden border-b border-border"
                      style={{
                        background: `radial-gradient(ellipse at 25% 60%, ${project.colorDim}, transparent 65%), var(--color-elevated)`,
                      }}
                    >
                      {/* Ambient abbreviation — large typographic anchor */}
                      <span
                        className="absolute -right-3 -bottom-5 font-display font-extrabold leading-none tracking-tighter select-none pointer-events-none transition-transform duration-500 group-hover:scale-105"
                        style={{
                          fontSize: 'clamp(5rem, 12vw, 8rem)',
                          color: project.color,
                          opacity: 0.07,
                        }}
                        aria-hidden="true"
                      >
                        {project.abbrev}
                      </span>

                      {/* Top-left meta: category badge + year */}
                      <div className="absolute top-4 left-4 flex items-center gap-2.5">
                        <span
                          className="font-mono text-[9px] font-medium px-2 py-0.5 rounded uppercase tracking-widest"
                          style={{
                            color: project.color,
                            background: `${project.color}18`,
                            border: `1px solid ${project.color}35`,
                          }}
                        >
                          {t(`projects.${slug}.category`)}
                        </span>
                        <span className="font-mono text-[9px] text-text-tertiary">
                          {project.year}
                        </span>
                      </div>

                      {/* Bottom-left: grid decoration — horizontal rule with color */}
                      <div
                        className="absolute bottom-0 left-0 right-0 h-px opacity-30"
                        style={{ background: `linear-gradient(to right, ${project.color}, transparent 50%)` }}
                        aria-hidden="true"
                      />
                    </div>

                    {/* Card content */}
                    <div className="p-5 md:p-6">
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <h3
                          className={cn(
                            'font-display font-bold text-lg tracking-tight',
                            'text-text-primary',
                            'group-hover:-translate-y-0.5 transition-transform duration-150'
                          )}
                        >
                          {t(`projects.${slug}.title`)}
                        </h3>
                        <ArrowUpRight
                          size={16}
                          className="text-text-tertiary group-hover:text-accent transition-colors duration-150 shrink-0 mt-1"
                          aria-hidden="true"
                        />
                      </div>

                      <p className="text-text-secondary text-sm leading-relaxed mb-4 max-w-prose">
                        {t(`projects.${slug}.summary`)}
                      </p>

                      {/* Tech stack pills */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className={cn(
                              'font-mono text-[10px] px-2 py-0.5 rounded',
                              'bg-white/5 text-text-tertiary border border-border'
                            )}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
