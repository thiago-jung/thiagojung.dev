// /src/constants/navigation.ts
// REGRA: Cada item aqui TEM uma página real correspondente.
// Se a página não existe, o item NÃO deve estar nesta lista.

import type { NavItem, Locale } from '@/types'

export const NAV_ITEMS: NavItem[] = [
  {
    labelKey: 'nav.home',
    href: { 'pt-BR': '/', en: '/' },
  },
  {
    labelKey: 'nav.manifesto',
    href: { 'pt-BR': '/manifesto', en: '/manifesto' },
  },
  {
    labelKey: 'nav.portfolio',
    href: { 'pt-BR': '/portfolio', en: '/portfolio' },
  },
  {
    labelKey: 'nav.card',
    href: { 'pt-BR': '/cartao', en: '/card' },
  },
]

/** Pages where Navbar should be hidden */
export const NAVBAR_HIDDEN_ROUTES: RegExp[] = [
  /\/cartao$/,
  /\/card$/,
]

/**
 * Get the href for a nav item given a locale.
 */
export function getNavHref(item: NavItem, locale: Locale): string {
  return item.href[locale]
}
