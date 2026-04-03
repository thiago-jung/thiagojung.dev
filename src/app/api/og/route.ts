// /src/app/api/og/route.ts
// DECISÃO: @vercel/og para OG images dinâmicas — geradas no edge, cacheadas.
// Cada rota/locale gera uma imagem personalizada.

import { ImageResponse } from 'next/og'
import type { NextRequest } from 'next/server'

export const runtime = 'edge'

const TITLES: Record<string, Record<string, string>> = {
  home: {
    'pt-BR': 'Data Scientist & Game Developer',
    en: 'Data Scientist & Game Developer',
  },
  manifesto: {
    'pt-BR': 'Manifesto',
    en: 'Manifesto',
  },
  portfolio: {
    'pt-BR': 'Portfólio',
    en: 'Portfolio',
  },
  card: {
    'pt-BR': 'Cartão Digital',
    en: 'Digital Card',
  },
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const locale = searchParams.get('locale') ?? 'pt-BR'
  const page = searchParams.get('page') ?? 'home'
  const slug = searchParams.get('slug')

  const title = slug
    ? slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
    : TITLES[page]?.[locale] ?? TITLES.home[locale]

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '60px',
          backgroundColor: '#050508',
          color: '#E2E2EA',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        {/* Top: Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '32px',
              height: '32px',
              border: '2px solid #00F0B5',
              borderRadius: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '14px',
              fontWeight: 700,
              color: '#00F0B5',
            }}
          >
            TJ
          </div>
          <span style={{ fontSize: '16px', color: '#7A7A8A' }}>
            thiagojung.dev
          </span>
        </div>

        {/* Center: Title */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <span
            style={{
              fontSize: '14px',
              color: '#00F0B5',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
            }}
          >
            {page === 'home' ? 'Thiago Jung' : page.toUpperCase()}
          </span>
          <span
            style={{
              fontSize: '56px',
              fontWeight: 800,
              letterSpacing: '-0.04em',
              lineHeight: 1.1,
              maxWidth: '900px',
            }}
          >
            {title}
          </span>
        </div>

        {/* Bottom: Badge */}
        <div style={{ display: 'flex', gap: '12px' }}>
          {['DATA SCIENCE', 'GAME DEV', 'SOFTWARE ENG'].map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: '12px',
                padding: '4px 12px',
                borderRadius: '6px',
                border: '1px solid rgba(0, 240, 181, 0.2)',
                color: '#00F0B5',
                backgroundColor: 'rgba(0, 240, 181, 0.06)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}
