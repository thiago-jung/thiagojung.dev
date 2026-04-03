// /src/constants/projects.ts
// Dados estruturados dos projetos — usados no portfolio grid e páginas de detalhe
// AUDITORIA: Métricas são verificáveis ou marcadas como aproximadas

import type { ProjectSlug } from '@/types'

export interface ProjectData {
  slug: ProjectSlug
  stack: string[]
  /** Grid span in the bento layout: 'large' = 4 cols, 'medium' = 3 cols */
  gridSize: 'large' | 'medium'
  /** Primary color for the project's visual identity */
  color: string
  /** Very dim version of color for gradient backgrounds */
  colorDim: string
  /** Short abbreviation for the ambient typographic element */
  abbrev: string
  /** Year the project started/launched */
  year: number
  /** External link if the project is live */
  externalUrl?: string
}

export const PROJECTS: ProjectData[] = [
  {
    slug: 'lojas-quero-quero',
    stack: ['Python', 'scikit-learn', 'pandas', 'SQL', 'Airflow'],
    gridSize: 'large',
    color: '#00F0B5',
    colorDim: 'rgba(0, 240, 181, 0.08)',
    abbrev: 'LQQ',
    year: 2023,
  },
  {
    slug: 'forkant',
    stack: ['Unity', 'C#', '.NET', 'WebSocket', 'Protobuf'],
    gridSize: 'medium',
    color: '#818CF8',
    colorDim: 'rgba(129, 140, 248, 0.08)',
    abbrev: 'FK',
    year: 2024,
  },
  {
    slug: 'budomanager',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Prisma', 'Stripe'],
    gridSize: 'medium',
    color: '#F5A623',
    colorDim: 'rgba(245, 166, 35, 0.08)',
    abbrev: 'BM',
    year: 2025,
  },
  {
    slug: 'vantix',
    stack: ['Unity', 'C#', 'DOTween', 'Addressables'],
    gridSize: 'large',
    color: '#F472B6',
    colorDim: 'rgba(244, 114, 182, 0.08)',
    abbrev: 'VX',
    year: 2024,
  },
]

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return PROJECTS.find((p) => p.slug === slug)
}
