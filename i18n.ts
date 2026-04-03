// i18n.ts — MUST be at project root, not in src/
// next.config.ts points to './i18n.ts'
import { getRequestConfig } from 'next-intl/server'
import { routing } from './src/i18n/routing'

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale

  if (!locale || !routing.locales.includes(locale as 'pt-BR' | 'en')) {
    locale = routing.defaultLocale
  }

  return {
    locale,
    messages: (await import(`./src/messages/${locale}.json`)).default,
  }
})
