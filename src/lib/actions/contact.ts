// /src/lib/actions/contact.ts
'use server'

// DECISÃO: Server Action — zero API route. Direct server-side execution.
// Guard: If RESEND_API_KEY is missing, logs data in dev and returns success.

import { z } from 'zod'

/** Escape HTML special chars to prevent injection in the email body. */
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
}

const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email().max(200),
  message: z.string().min(10).max(5000),
})

interface ContactResult {
  success: boolean
  error?: string
}

export async function submitContact(formData: FormData): Promise<ContactResult> {
  const raw = {
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  }

  // Validate with Zod on server
  const parsed = contactSchema.safeParse(raw)
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.errors.map((e) => e.message).join(', '),
    }
  }

  const { name, email, message } = parsed.data

  // Check for Resend API key
  const apiKey = process.env.RESEND_API_KEY
  const contactEmail = process.env.CONTACT_EMAIL ?? 'contato@thiagojung.dev'

  if (!apiKey) {
    // DEV fallback — log, don't simulate
    console.warn('[Contact] RESEND_API_KEY not configured. Message logged:')
    console.info('[Contact]', { name, email, message })
    return { success: true }
  }

  try {
    // Dynamic import to avoid bundling Resend when key is absent
    const { Resend } = await import('resend')
    const resend = new Resend(apiKey)

    const safeName = escapeHtml(name)
    const safeEmail = escapeHtml(email)
    const safeMessage = escapeHtml(message)

    await resend.emails.send({
      from: `${safeName} via Portfolio <onboarding@resend.dev>`,
      to: contactEmail,
      replyTo: email,
      subject: `[thiagojung.dev] Mensagem de ${safeName}`,
      html: `
        <div style="font-family: monospace; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #00F0B5; border-bottom: 1px solid #333; padding-bottom: 8px;">
            Nova mensagem via portfólio
          </h2>
          <p><strong>Nome:</strong> ${safeName}</p>
          <p><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
          <p><strong>Mensagem:</strong></p>
          <div style="background: #0C0C12; padding: 16px; border-radius: 8px; border: 1px solid #222;">
            <p style="white-space: pre-wrap; color: #E2E2EA;">${safeMessage}</p>
          </div>
          <p style="color: #7A7A8A; font-size: 12px; margin-top: 24px;">
            Enviado via thiagojung.dev
          </p>
        </div>
      `,
    })

    return { success: true }
  } catch (err) {
    console.error('[Contact] Resend error:', err)
    return { success: false, error: 'Failed to send email.' }
  }
}
