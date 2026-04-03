// /src/app/[locale]/(site)/portfolio/[slug]/page.tsx
// REGRA: generateStaticParams OBRIGATÓRIO em toda rota dinâmica.
// notFound() DEVE ser chamado quando slug não corresponde a dados reais.

import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { ArrowLeft } from 'lucide-react'

import { cn } from '@/lib/utils'
import { SITE } from '@/constants/site'
import { PROJECTS, getProjectBySlug } from '@/constants/projects'
import { PROJECT_SLUGS, type Locale } from '@/types'
import { BreadcrumbSchema } from '@/components/ui/Schema'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Link } from '@/i18n/navigation'

// ── Static params: all valid [slug] values ──
export function generateStaticParams() {
  return PROJECT_SLUGS.map((slug) => ({ slug }))
}

// ── Metadata ──
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return {}

  const t = await getTranslations({ locale, namespace: `portfolio.projects.${slug}` })

  return {
    title: t('title'),
    description: t('summary'),
    openGraph: {
      title: `${t('title')} — ${SITE.name}`,
      description: t('summary'),
      images: [{ url: `/api/og?locale=${locale}&page=project&slug=${slug}`, width: 1200, height: 630 }],
    },
    alternates: {
      canonical: `${SITE.url}/${locale}/portfolio/${slug}`,
    },
  }
}

// ── Page ──
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>
}) {
  const { locale, slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  const t = await getTranslations({ locale, namespace: `portfolio.projects.${slug}` })
  const tPage = await getTranslations({ locale, namespace: 'portfolio.page' })
  const tPortfolio = await getTranslations({ locale, namespace: 'portfolio' })
  const tNav = await getTranslations({ locale, namespace: 'nav' })

  const breadcrumbs = [
    { name: tNav('home'), url: `/${locale}` },
    { name: tNav('portfolio'), url: `/${locale}/portfolio` },
    { name: t('title'), url: `/${locale}/portfolio/${slug}` },
  ]

  return (
    <>
      <BreadcrumbSchema items={breadcrumbs} />

      <article className={cn('px-5 md:px-8 lg:px-16 pt-32 pb-24 md:pb-32')}>
        <div className="max-w-4xl mx-auto">
          {/* Back link */}
          <Link href="/portfolio" locale={locale} className="inline-block mb-8">
            <Button variant="ghost" size="sm" className="gap-1.5">
              <ArrowLeft size={14} aria-hidden="true" />
              {tPage('back')}
            </Button>
          </Link>

          {/* Header */}
          <header className="mb-12">
            <Badge variant="default" size="sm" className="mb-4">
              {t('category')}
            </Badge>
            <h1
              className={cn(
                'font-display font-extrabold tracking-[-0.04em] leading-tight',
                'text-[clamp(2rem,6vw,4rem)]',
                'mb-4'
              )}
            >
              {t('title')}
            </h1>
            <p className="text-text-secondary text-lg leading-relaxed max-w-2xl">
              {t('summary')}
            </p>
          </header>

          {/* Project hero — per-project visual identity */}
          <div
            className="relative rounded-2xl overflow-hidden mb-12 border border-border"
            style={{
              background: `radial-gradient(ellipse at 20% 60%, ${project.colorDim}, transparent 65%), var(--color-elevated)`,
              minHeight: '240px',
            }}
          >
            <span
              className="absolute -right-4 -bottom-6 font-display font-extrabold leading-none tracking-tighter select-none pointer-events-none"
              style={{
                fontSize: 'clamp(8rem, 18vw, 14rem)',
                color: project.color,
                opacity: 0.06,
              }}
              aria-hidden="true"
            >
              {project.abbrev}
            </span>

            {/* Bottom accent line */}
            <div
              className="absolute bottom-0 left-0 right-0 h-px"
              style={{ background: `linear-gradient(to right, ${project.color}60, transparent 60%)` }}
              aria-hidden="true"
            />

            {/* Content */}
            <div
              className="relative flex flex-col justify-between p-7 md:p-10"
              style={{ minHeight: '240px' }}
            >
              <div className="flex items-center gap-3">
                <span
                  className="font-mono text-[9px] font-medium px-2 py-0.5 rounded uppercase tracking-widest"
                  style={{
                    color: project.color,
                    background: `${project.color}18`,
                    border: `1px solid ${project.color}35`,
                  }}
                >
                  {t('category')}
                </span>
                <span className="font-mono text-[9px] text-text-tertiary">{project.year}</span>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-8">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/5 text-text-secondary border border-border"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-12">
            <h2 className="font-display font-bold text-xl tracking-tight mb-4">
              {tPage('about')}
            </h2>
            <p className="text-text-secondary text-base leading-relaxed max-w-2xl">
              {t('description')}
            </p>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 gap-4 mb-12">
            <div className="p-5 rounded-xl border border-border bg-surface/30">
              <p
                className="font-mono text-2xl font-bold mb-1"
                style={{ color: project.color }}
              >
                {t('metrics.value1')}
              </p>
              <p className="font-mono text-xs text-text-tertiary">
                {t('metrics.label1')}
              </p>
            </div>
            <div className="p-5 rounded-xl border border-border bg-surface/30">
              <p
                className="font-mono text-2xl font-bold mb-1"
                style={{ color: project.color }}
              >
                {t('metrics.value2')}
              </p>
              <p className="font-mono text-xs text-text-tertiary">
                {t('metrics.label2')}
              </p>
            </div>
          </div>

          {/* Tech stack */}
          <div>
            <h2 className="font-display font-bold text-xl tracking-tight mb-4">
              {tPortfolio('techStack')}
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className={cn(
                    'font-mono text-xs px-3 py-1.5 rounded-md',
                    'bg-white/5 text-text-secondary border border-border'
                  )}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>
    </>
  )
}
