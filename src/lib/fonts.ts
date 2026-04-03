// /src/lib/fonts.ts
// DECISÃO: Syne via next/font/google, Geist via npm package, JetBrains Mono via next/font/google
// PERF: Variable fonts + next/font = zero layout shift, self-hosted, optimal loading

import { Syne, JetBrains_Mono } from 'next/font/google'
import { GeistSans } from 'geist/font/sans'

export const fontSyne = Syne({
  subsets: ['latin'],
  weight: ['700', '800'],
  display: 'swap',
  variable: '--font-syne',
})

export const fontJetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
})

// Geist Sans exposes --font-geist-sans automatically via the npm package
export const fontGeistSans = GeistSans

/**
 * Combine all font CSS variables for the root <html> element.
 * Usage in layout: className={fontVariables}
 */
export const fontVariables = [
  fontSyne.variable,
  fontJetBrainsMono.variable,
  fontGeistSans.variable,
].join(' ')
