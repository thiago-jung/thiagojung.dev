// next.config.ts
import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./i18n.ts')

const nextConfig: NextConfig = {
  // PERF: Strict mode catches side-effect bugs in development
  reactStrictMode: true,

  // PERF: Output standalone for Docker/serverless deployments
  // output: 'standalone',

  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      // PREENCHER: adicionar domínios de imagens externas quando necessário
    ],
  },

  // PERF: Bundle analyzer in development
  ...(process.env.ANALYZE === 'true'
    ? {
        experimental: {
          // Enable if @next/bundle-analyzer is installed
        },
      }
    : {}),
}

export default withNextIntl(nextConfig)
