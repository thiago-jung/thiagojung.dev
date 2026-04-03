// /src/components/sections/CTASection.tsx
'use client'

// DECISÃO: Inline contact form in CTA section — reduces friction vs separate /contact page.
// React Hook Form + Zod on client, Server Action on submit.

import { useTranslations } from 'next-intl'
import { motion, useReducedMotion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState, useMemo } from 'react'
import { toast } from 'sonner'
import { Send, CheckCircle } from 'lucide-react'

import { cn } from '@/lib/utils'
import { fadeSlideUp, sectionReveal } from '@/lib/animation-variants'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Input, Textarea } from '@/components/ui/Input'
import { submitContact } from '@/lib/actions/contact'
import type { FormStatus, Locale } from '@/types'

interface CTASectionProps {
  locale: Locale
}

// Static shape for type inference — error messages supplied at runtime via i18n
const contactSchemaShape = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email().max(200),
  message: z.string().min(10).max(5000),
})
type FormValues = z.infer<typeof contactSchemaShape>

export function CTASection({ locale }: CTASectionProps) {
  const t = useTranslations('cta')
  const prefersReducedMotion = useReducedMotion()
  const [status, setStatus] = useState<FormStatus>('idle')

  const schema = useMemo(
    () =>
      z.object({
        name: z
          .string()
          .min(2, t('validation.nameMin'))
          .max(100),
        email: z
          .string()
          .min(1, t('validation.emailRequired'))
          .email(t('validation.emailInvalid')),
        message: z
          .string()
          .min(10, t('validation.messageMin'))
          .max(5000),
      }),
    [t]
  )

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  })

  async function onSubmit(data: FormValues) {
    setStatus('loading')

    const formData = new FormData()
    formData.set('name', data.name)
    formData.set('email', data.email)
    formData.set('message', data.message)

    const result = await submitContact(formData)

    if (result.success) {
      setStatus('success')
      reset()
      toast.success(t('form.sent'))
      // Reset status after 3s
      setTimeout(() => setStatus('idle'), 3000)
    } else {
      setStatus('error')
      toast.error(result.error ?? t('form.error'))
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  return (
    <section
      className={cn(
        'px-5 md:px-8 lg:px-16 py-24 md:py-32',
        'border-t border-border'
      )}
      aria-labelledby="cta-title"
    >
      <motion.div
        variants={prefersReducedMotion ? undefined : sectionReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-10%' }}
        className="max-w-2xl mx-auto"
      >
        {/* Header */}
        <div className="text-center mb-12">
          <Badge variant="neutral" size="sm" className="mb-4">
            {t('sectionLabel')}
          </Badge>
          <h2
            id="cta-title"
            className={cn(
              'font-display font-extrabold tracking-[-0.04em] leading-tight',
              'text-[clamp(2rem,5vw,3rem)]',
              'mb-3'
            )}
          >
            {t('title')}
          </h2>
          <p className="font-mono text-xs text-text-tertiary">
            {t('subtitle')}
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
          noValidate
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input
              label={t('form.name')}
              placeholder={t('form.namePlaceholder')}
              error={errors.name?.message}
              autoComplete="name"
              {...register('name')}
            />
            <Input
              label={t('form.email')}
              type="email"
              placeholder={t('form.emailPlaceholder')}
              error={errors.email?.message}
              autoComplete="email"
              {...register('email')}
            />
          </div>

          <Textarea
            label={t('form.message')}
            placeholder={t('form.messagePlaceholder')}
            error={errors.message?.message}
            rows={5}
            {...register('message')}
          />

          <div className="flex justify-center pt-2">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={status === 'loading'}
              disabled={status === 'success'}
              className="min-w-[200px]"
            >
              {status === 'success' ? (
                <>
                  <CheckCircle size={16} aria-hidden="true" />
                  {t('form.sent')}
                </>
              ) : status === 'loading' ? (
                t('form.sending')
              ) : (
                <>
                  <Send size={16} aria-hidden="true" />
                  {t('form.submit')}
                </>
              )}
            </Button>
          </div>
        </form>
      </motion.div>
    </section>
  )
}
