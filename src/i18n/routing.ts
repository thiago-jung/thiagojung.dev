// /src/i18n/routing.ts
// DECISÃO: next-intl com defineRouting (v3.25+ API obrigatória)
// ALTERNATIVA: getDictionary — descartado porque precisamos de URL routing
//   localizado (/pt-BR/manifesto vs /en/manifesto) e locale switcher nativo

import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['pt-BR', 'en'],
  defaultLocale: 'pt-BR',
  localePrefix: 'always',
  pathnames: {
    '/': '/',
    '/manifesto': '/manifesto',
    '/portfolio': '/portfolio',
    '/portfolio/[slug]': '/portfolio/[slug]',
    '/cartao': {
      'pt-BR': '/cartao',
      en: '/card',
    },
  },
})

export type AppLocale = (typeof routing.locales)[number]
export type AppPathnames = keyof typeof routing.pathnames
