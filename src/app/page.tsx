// /src/app/page.tsx
// Redirect bare / to /pt-BR — without this file, root URL returns 404
import { redirect } from 'next/navigation'

export default function RootPage() {
  redirect('/pt-BR')
}
