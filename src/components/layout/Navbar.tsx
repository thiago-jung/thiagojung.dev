// /src/components/layout/Navbar.tsx
'use client'

// DECISÃO: Client component because of scroll listener + animations.
// locale is passed as prop from SiteLayout — NEVER useLocale() here.

import { useState, useEffect, useCallback } from 'react'
import { usePathname } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

import { cn } from '@/lib/utils'
import { navbarReveal } from '@/lib/animation-variants'
import { NAV_ITEMS, getNavHref } from '@/constants/navigation'
import { SITE } from '@/constants/site'
import type { Locale } from '@/types'
import { Link } from '@/i18n/navigation'
import { LocaleSwitcher } from './LocaleSwitcher'
import { MobileMenu } from './MobileMenu'

interface NavbarProps {
  locale: Locale
}

export function Navbar({ locale }: NavbarProps) {
  const t = useTranslations()
  const pathname = usePathname()
  const prefersReducedMotion = useReducedMotion()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  // ── Scroll detection for state 1 → state 2 transition ──
  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 80)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // Check initial state
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  // ── Lock body scroll when mobile menu is open ──
  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isMobileOpen])

  // ── Check if a nav item is the active route ──
  function isActive(href: string): boolean {
    const localePath = `/${locale}${href === '/' ? '' : href}`
    if (href === '/') {
      return pathname === `/${locale}` || pathname === `/${locale}/`
    }
    return pathname.startsWith(localePath)
  }

  return (
    <>
      <motion.header
        variants={prefersReducedMotion ? undefined : navbarReveal}
        initial="hidden"
        animate="visible"
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-base/85 backdrop-blur-lg border-b border-border'
            : 'bg-transparent border-b border-transparent'
        )}
      >
        <nav
          className="max-w-7xl mx-auto flex items-center justify-between px-5 md:px-8 lg:px-16 h-16"
          aria-label={t('nav.a11y.mainNavigation')}
        >
          {/* ── Logo ── */}
          <Link
            href="/"
            locale={locale}
            className="group flex items-center gap-2"
            aria-label={`${SITE.name} - ${t('nav.a11y.home')}`}
          >
            {/* SVG Logo mark — geometric "TJ" monogram */}
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-accent transition-transform duration-150 group-hover:scale-105"
              aria-hidden="true"
            >
              <rect
                x="1"
                y="1"
                width="26"
                height="26"
                rx="4"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M7 8h14M14 8v13M14 21c0-3 4-3 4-6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-mono text-sm font-medium text-text-primary tracking-tight hidden sm:block">
              {SITE.name}
            </span>
          </Link>

          {/* ── Desktop Nav Links ── */}
          <ul className="hidden md:flex items-center gap-8" role="list">
            {NAV_ITEMS.map((item) => {
              const href = getNavHref(item, locale)
              const active = isActive(href)
              // Extract the key from labelKey (e.g. "nav.home" → "home")
              const labelKeyPart = item.labelKey.split('.').pop() as string

              return (
                <li key={item.labelKey}>
                  <Link
                    href={href as '/'}
                    locale={locale}
                    className={cn(
                      'relative py-1 text-sm font-medium transition-colors duration-150',
                      active
                        ? 'text-text-primary'
                        : 'text-text-secondary hover:text-text-primary'
                    )}
                  >
                    {t(`nav.${labelKeyPart}`)}
                    {/* Active route indicator — animated underline */}
                    {active && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute -bottom-0.5 left-0 right-0 h-px bg-accent"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>

          {/* ── Right side: Locale switcher + Mobile toggle ── */}
          <div className="flex items-center gap-3">
            <LocaleSwitcher locale={locale} />

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="md:hidden relative w-10 h-10 flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors"
              aria-label={isMobileOpen ? t('nav.a11y.closeMenu') : t('nav.a11y.openMenu')}
              aria-expanded={isMobileOpen}
            >
              <AnimatePresence mode="wait" initial={false}>
                {isMobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ opacity: 0, rotate: -90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.15 }}
                  >
                    <X size={20} aria-hidden="true" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ opacity: 0, rotate: 90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: -90 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Menu size={20} aria-hidden="true" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </nav>
      </motion.header>

      {/* ── Mobile Menu (rendered outside header for z-index isolation) ── */}
      <AnimatePresence>
        {isMobileOpen && (
          <MobileMenu
            locale={locale}
            onClose={() => setIsMobileOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
