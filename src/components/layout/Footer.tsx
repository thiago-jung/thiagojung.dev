// /src/components/layout/Footer.tsx
// DECISÃO: Server component — no interactivity needed.
// locale passed as prop from SiteLayout, NEVER useLocale().

import { getTranslations } from 'next-intl/server'
import { Github, Linkedin } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SITE } from '@/constants/site'
import type { Locale } from '@/types'

interface FooterProps {
  locale: Locale
}

export async function Footer({ locale }: FooterProps) {
  const t = await getTranslations({ locale, namespace: 'footer' })

  const currentYear = new Date().getFullYear()

  return (
    <footer
      className={cn(
        'border-t border-border',
        'px-5 md:px-8 lg:px-16 py-12 md:py-16'
      )}
      role="contentinfo"
    >
      <div className="max-w-7xl mx-auto">
        {/* Top row: branding + social */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
          {/* Logo + tagline */}
          <div>
            <p className="font-display text-lg font-bold tracking-tight text-text-primary">
              {SITE.name}
            </p>
            <p className="font-mono text-xs text-text-tertiary mt-1 max-w-sm">
              {t('builtWith')}
            </p>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4">
            <a
              href={SITE.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-tertiary hover:text-text-primary transition-colors duration-150"
              aria-label="GitHub"
            >
              <Github size={18} aria-hidden="true" />
            </a>
            <a
              href={SITE.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-tertiary hover:text-text-primary transition-colors duration-150"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-border mb-8" />

        {/* Bottom row: copyright */}
        <div>
          <p className="font-mono text-xs text-text-tertiary">
            &copy; {currentYear} {t('copyright')}
          </p>
        </div>
      </div>
    </footer>
  )
}
