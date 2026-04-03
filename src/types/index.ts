// /src/types/index.ts
// DECISÃO: Interfaces globais derivadas da arquitetura.
// Zero `any` — o TypeScript strict é o type-checker do projeto.

export type Locale = 'pt-BR' | 'en'

export const SUPPORTED_LOCALES: Locale[] = ['pt-BR', 'en']
export const DEFAULT_LOCALE: Locale = 'pt-BR'

// ═══════════════════════════════════════════
// Navigation
// ═══════════════════════════════════════════

export interface NavItem {
  labelKey: string
  href: Record<Locale, string>
}

// ═══════════════════════════════════════════
// Projects / Portfolio
// ═══════════════════════════════════════════

export interface ProjectMetric {
  label: string
  value: string
}

export interface Project {
  slug: string
  title: string
  category: string
  summary: string
  description: string
  stack: string[]
  metrics: ProjectMetric[]
  /** Accent color override for this project card (optional) */
  accentOverride?: string
}

export const PROJECT_SLUGS = [
  'lojas-quero-quero',
  'forkant',
  'budomanager',
  'vantix',
] as const

export type ProjectSlug = (typeof PROJECT_SLUGS)[number]

// ═══════════════════════════════════════════
// Business Card
// ═══════════════════════════════════════════

export interface BusinessCardData {
  name: string
  role: string
  company?: string
  tagline: string
  email: string
  phone?: string
  website: string
  location: string
}

export type CardVariant = 'front' | 'back'

// ═══════════════════════════════════════════
// Contact Form
// ═══════════════════════════════════════════

export interface ContactFormData {
  name: string
  email: string
  message: string
}

export type FormStatus = 'idle' | 'loading' | 'success' | 'error'

// ═══════════════════════════════════════════
// Page Props (Next.js 15 — params is Promise)
// ═══════════════════════════════════════════

export interface LocaleParams {
  params: Promise<{ locale: Locale }>
}

export interface ProjectParams {
  params: Promise<{ locale: Locale; slug: string }>
}

// ═══════════════════════════════════════════
// Proof / Metrics Section
// ═══════════════════════════════════════════

export interface MetricItem {
  value: number
  suffix: string
  label: string
}

// ═══════════════════════════════════════════
// Schema.org
// ═══════════════════════════════════════════

export interface SchemaOrgPerson {
  name: string
  jobTitle: string
  url: string
  sameAs: string[]
  knowsAbout: string[]
}
