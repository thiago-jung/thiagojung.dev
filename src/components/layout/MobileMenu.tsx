// /src/components/layout/MobileMenu.tsx
'use client'

// DECISÃO: Fullscreen overlay with clip-path reveal (not slide).
// Renders as portal-like overlay outside normal flow.

import { usePathname } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'

import { cn } from '@/lib/utils'
import {
  mobileMenuOverlay,
  mobileMenuPanel,
  mobileMenuItem,
} from '@/lib/animation-variants'
import { NAV_ITEMS, getNavHref } from '@/constants/navigation'
import { SITE } from '@/constants/site'
import type { Locale } from '@/types'
import { Link } from '@/i18n/navigation'

interface MobileMenuProps {
  locale: Locale
  onClose: () => void
}

export function MobileMenu({ locale, onClose }: MobileMenuProps) {
  const t = useTranslations()
  const pathname = usePathname()

  function isActive(href: string): boolean {
    const localePath = `/${locale}${href === '/' ? '' : href}`
    if (href === '/') {
      return pathname === `/${locale}` || pathname === `/${locale}/`
    }
    return pathname.startsWith(localePath)
  }

  return (
    <motion.div
      className="fixed inset-0 z-40 md:hidden"
      variants={mobileMenuOverlay}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-base/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <motion.nav
        className={cn(
          'absolute inset-x-0 top-16 bottom-0',
          'bg-surface/95 backdrop-blur-xl',
          'flex flex-col justify-center px-8'
        )}
        variants={mobileMenuPanel}
        initial="hidden"
        animate="visible"
        exit="exit"
        aria-label={t('nav.a11y.mobileNavigation')}
      >
        <ul className="space-y-2" role="list">
          {NAV_ITEMS.map((item) => {
            const href = getNavHref(item, locale)
            const active = isActive(href)
            const labelKeyPart = item.labelKey.split('.').pop() as string

            return (
              <motion.li key={item.labelKey} variants={mobileMenuItem}>
                <Link
                  href={href as '/'}
                  locale={locale}
                  onClick={onClose}
                  className={cn(
                    'block py-4 text-3xl font-display font-bold tracking-tight transition-colors',
                    active
                      ? 'text-accent'
                      : 'text-text-secondary hover:text-text-primary'
                  )}
                >
                  {t(`nav.${labelKeyPart}`)}
                </Link>
              </motion.li>
            )
          })}
        </ul>

        {/* Bottom info */}
        <motion.div
          variants={mobileMenuItem}
          className="mt-auto pb-12 pt-8 border-t border-border"
        >
          <p className="font-mono text-xs text-text-tertiary">
            {SITE.author.email}
          </p>
          <p className="font-mono text-xs text-text-tertiary mt-1">
            {SITE.author.location}
          </p>
        </motion.div>
      </motion.nav>
    </motion.div>
  )
}
