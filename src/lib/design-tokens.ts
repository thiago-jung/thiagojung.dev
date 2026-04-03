// /src/lib/design-tokens.ts
// DECISÃO: Tokens centralizados — toda decisão visual aponta para cá.
// ALTERNATIVA: Tailwind theme extend inline — descartado por falta de semântica.
// Estes valores são espelhados em globals.css como CSS custom properties.

export const tokens = {
  color: {
    base: '#050508',
    surface: '#0C0C12',
    elevated: '#12121A',
    border: 'rgba(255, 255, 255, 0.06)',
    borderHover: 'rgba(255, 255, 255, 0.12)',
    text: {
      primary: '#E2E2EA',
      secondary: '#7A7A8A',
      tertiary: '#4A4A5A',
    },
    accent: {
      DEFAULT: '#00F0B5',
      hover: '#00D9A3',
      glow: '#00F0B520',
      subtle: '#00F0B510',
    },
    warm: {
      DEFAULT: '#F5A623',
      glow: '#F5A62320',
      subtle: '#F5A62310',
    },
    semantic: {
      success: '#00F0B5',
      error: '#FF4040',
      warning: '#F5A623',
    },
  },

  typography: {
    display: 'var(--font-syne)',
    body: 'var(--font-geist-sans)',
    mono: 'var(--font-jetbrains-mono)',
    scale: {
      xs: 'clamp(0.64rem, 1.5vw, 0.75rem)',
      sm: 'clamp(0.8rem, 1.8vw, 0.875rem)',
      base: 'clamp(1rem, 2vw, 1rem)',
      lg: 'clamp(1.25rem, 2.5vw, 1.25rem)',
      xl: 'clamp(1.563rem, 3vw, 1.5rem)',
      '2xl': 'clamp(1.953rem, 4vw, 2rem)',
      '3xl': 'clamp(2.441rem, 5vw, 3rem)',
      '4xl': 'clamp(3.052rem, 6vw, 4rem)',
      hero: 'clamp(3.815rem, 8vw, 6rem)',
    },
  },

  animation: {
    microInteraction: { duration: 0.15, ease: [0.4, 0, 0.2, 1] as const },
    reveal: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
    dramatic: { duration: 1.2, ease: [0.76, 0, 0.24, 1] as const },
    spring: { type: 'spring' as const, stiffness: 400, damping: 30 },
    springGentle: { type: 'spring' as const, stiffness: 120, damping: 20 },
  },

  spacing: {
    sectionY: 'py-24 md:py-32',
    sectionX: 'px-5 md:px-8 lg:px-16',
    container: 'max-w-7xl mx-auto',
    prose: 'max-w-2xl',
  },
} as const

export type Tokens = typeof tokens
