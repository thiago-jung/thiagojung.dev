// /src/lib/animation-variants.ts
// DECISÃO: Variants declarados fora de componentes — evita re-criação em cada render.
// Cada variant set é nomeado semanticamente de acordo com a coreografia do Bloco A.

import type { Variants, Transition } from 'framer-motion'

// ═══════════════════════════════════════════
// TRANSITIONS (reusáveis)
// ═══════════════════════════════════════════

export const transitions = {
  micro: { duration: 0.15, ease: [0.4, 0, 0.2, 1] } satisfies Transition,
  reveal: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } satisfies Transition,
  dramatic: { duration: 1.2, ease: [0.76, 0, 0.24, 1] } satisfies Transition,
  spring: { type: 'spring', stiffness: 400, damping: 30 } satisfies Transition,
  springGentle: { type: 'spring', stiffness: 120, damping: 20 } satisfies Transition,
} as const

// ═══════════════════════════════════════════
// CONTAINER VARIANTS (stagger parents)
// ═══════════════════════════════════════════

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
} satisfies Variants

export const staggerContainerSlow = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
} satisfies Variants

// ═══════════════════════════════════════════
// CHILD VARIANTS (items inside stagger)
// ═══════════════════════════════════════════

/** Standard reveal — slide up 24px + fade */
export const fadeSlideUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: transitions.reveal,
  },
} satisfies Variants

/** Subtle reveal — slide up 16px + fade (for CTAs, secondary content) */
export const fadeSlideUpSmall = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: transitions.reveal,
  },
} satisfies Variants

/** Section reveal — slide up 32px + fade (for whole sections on scroll) */
export const sectionReveal = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
} satisfies Variants

/** Portfolio card reveal — scale + fade (zoom-in sutil) */
export const cardReveal = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
} satisfies Variants

// ═══════════════════════════════════════════
// HERO VARIANTS (entrada orquestrada)
// ═══════════════════════════════════════════

export const heroContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.12,
    },
  },
} satisfies Variants

/** Hero word reveal — per-word stagger */
export const heroWord = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
} satisfies Variants

export const heroBadge = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: transitions.spring,
  },
} satisfies Variants

export const heroSubheadline = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.1,
    },
  },
} satisfies Variants

export const heroCTAs = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.16,
    },
  },
} satisfies Variants

// ═══════════════════════════════════════════
// NAVBAR VARIANTS
// ═══════════════════════════════════════════

export const navbarReveal = {
  hidden: { opacity: 0, y: -8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.05,
    },
  },
} satisfies Variants

// ═══════════════════════════════════════════
// MOBILE MENU VARIANTS
// ═══════════════════════════════════════════

export const mobileMenuOverlay = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.2, delay: 0.1 } },
} satisfies Variants

export const mobileMenuPanel = {
  hidden: { clipPath: 'inset(0 0 100% 0)' },
  visible: {
    clipPath: 'inset(0 0 0% 0)',
    transition: {
      duration: 0.5,
      ease: [0.76, 0, 0.24, 1],
      staggerChildren: 0.06,
      delayChildren: 0.2,
    },
  },
  exit: {
    clipPath: 'inset(0 0 100% 0)',
    transition: {
      duration: 0.4,
      ease: [0.76, 0, 0.24, 1],
    },
  },
} satisfies Variants

export const mobileMenuItem = {
  hidden: { opacity: 0, x: -16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: transitions.reveal,
  },
  exit: { opacity: 0, transition: { duration: 0.15 } },
} satisfies Variants

// ═══════════════════════════════════════════
// SCROLL INDICATOR
// ═══════════════════════════════════════════

export const scrollIndicator = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { delay: 1.2, duration: 0.5 },
  },
} satisfies Variants

export const scrollPulse = {
  animate: {
    y: [0, 4, 0],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

// ═══════════════════════════════════════════
// COUNTER (metrics animation)
// ═══════════════════════════════════════════

export const counterReveal = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: transitions.springGentle,
  },
} satisfies Variants

// ═══════════════════════════════════════════
// CARD HOVER (interactive glow)
// ═══════════════════════════════════════════

export const cardHover = {
  rest: {
    borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  hover: {
    borderColor: 'rgba(0, 240, 181, 0.2)',
    transition: transitions.micro,
  },
} satisfies Variants

// ═══════════════════════════════════════════
// MANIFESTO SECTION (horizontal clip reveal)
// ═══════════════════════════════════════════

export const clipRevealHorizontal = {
  hidden: { clipPath: 'inset(0 100% 0 0)' },
  visible: {
    clipPath: 'inset(0 0% 0 0)',
    transition: {
      duration: 0.8,
      ease: [0.76, 0, 0.24, 1],
    },
  },
} satisfies Variants

// ═══════════════════════════════════════════
// FORM STATES
// ═══════════════════════════════════════════

export const formError = {
  shake: {
    x: [0, -3, 3, -3, 3, 0],
    transition: { duration: 0.3 },
  },
}

export const formSuccess = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
}
