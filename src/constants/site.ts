// /src/constants/site.ts
// DECISÃO: Centralizar dados do site — evita magic strings em componentes.

export const SITE = {
  name: 'Thiago Jung',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://thiagojung.dev',
  description: {
    'pt-BR': 'Builder. Problemas viram produto — com a tecnologia que o problema pede.',
    en: 'Builder. Problems become products — with whatever technology they demand.',
  },
  author: {
    name: 'Thiago Jung',
    role: 'Builder',
    email: 'contato@thiagojung.dev',
    location: 'Porto Alegre, RS',
    website: 'thiagojung.dev',
  },
  social: {
    github: 'https://github.com/thiagojung', // PREENCHER: URL real
    linkedin: 'https://linkedin.com/in/thiagojung', // PREENCHER: URL real
  },
} as const
