// /src/app/layout.tsx
// Root layout — minimal wrapper. The real layout lives in [locale]/layout.tsx.
// This file MUST exist or Next.js 15 throws a build error.

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
