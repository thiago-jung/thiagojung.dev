// /src/lib/vcf-generator.ts
// Generates a vCard 3.0 .vcf string for contact download.
// Compatible with iOS Contacts, Android Contacts, Outlook.

import type { BusinessCardData } from '@/types'

export function generateVCard(data: BusinessCardData): string {
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${data.name}`,
    `N:${data.name.split(' ').reverse().join(';')};;;`,
    `TITLE:${data.role}`,
    ...(data.company ? [`ORG:${data.company}`] : []),
    `EMAIL;TYPE=INTERNET:${data.email}`,
    ...(data.phone ? [`TEL;TYPE=CELL:${data.phone}`] : []),
    `URL:https://${data.website}`,
    ...(data.location ? [`ADR;TYPE=WORK:;;${data.location};;;;`] : []),
    ...(data.tagline ? [`NOTE:${data.tagline}`] : []),
    'END:VCARD',
  ]

  return lines.join('\r\n')
}

/**
 * Download vCard as .vcf file.
 * Works in both desktop and mobile browsers.
 */
export function downloadVCard(data: BusinessCardData): void {
  const vcf = generateVCard(data)
  const blob = new Blob([vcf], { type: 'text/vcard;charset=utf-8' })
  const url = URL.createObjectURL(blob)

  const link = document.createElement('a')
  link.href = url
  link.download = `${data.name.toLowerCase().replace(/\s+/g, '-')}.vcf`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
