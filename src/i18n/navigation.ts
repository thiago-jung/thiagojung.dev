// /src/i18n/navigation.ts
// Typed navigation helpers that respect locale routing
import { createNavigation } from 'next-intl/navigation'
import { routing } from './routing'

export const {
  Link,
  redirect,
  usePathname,
  useRouter,
  getPathname,
} = createNavigation(routing)
