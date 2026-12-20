'use client'

import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

// Sans cela, la bibliothèque essaie « eval », que le site interdit (next.config.js)
z.config({ jitless: true })

const schema = z.object({
  nom: z.string().trim().min(2, 'Indiquez votre nom').max(100, 'Nom trop long'),
  email: z.string().trim().email('Email invalide'),
  sujet: z.string().trim().min(3, 'Indiquez un sujet').max(200, 'Sujet trop long'),
  message: z.string().trim().min(10, 'Message trop court').max(2000, 'Message trop long (2000 caractères au plus)'),
})

type FormData = z.infer<typeof schema>

export default function ContactForm() {
  const [sent, setSent] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  // Une page peut proposer le sujet : /contact?sujet=… (components/guide/WordFinder.tsx)
  useEffect(() => {
    const sujet = new URLSearchParams(window.location.search).get('sujet')
    if (sujet) setValue('sujet', sujet.slice(0, 200))
  }, [setValue])

  const onSubmit = async (data: FormData) => {
    setSubmitError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) {
        const json = await res.json().catch(() => ({}))
        setSubmitError((json as { error?: string }).error || 'Le message n’est pas parti. Réessayez dans un instant.')
        return
      }
      setSent(true)
    } catch {
      setSubmitError('Le message n’est pas parti. Vérifiez votre connexion et réessayez.')
    }
  }

  if (sent) {
    return (
      <div className="sent" role="status">
        <h2>Message envoyé</h2>
        <p>Merci pour votre message. Nous vous répondons sous 48 heures.</p>
      </div>
    )
  }

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="two">
        <div className="field">
          <label htmlFor="c-nom">Nom</label>
          <input id="c-nom" autoComplete="name" {...register('nom')} aria-invalid={!!errors.nom} />
          {errors.nom && <p className="err">{errors.nom.message}</p>}
        </div>
        <div className="field">
          <label htmlFor="c-email">Email</label>
          <input id="c-email" type="email" autoComplete="email" {...register('email')} aria-invalid={!!errors.email} />
          {errors.email && <p className="err">{errors.email.message}</p>}
        </div>
      </div>
      <div className="field">
        <label htmlFor="c-sujet">Sujet</label>
        <input id="c-sujet" {...register('sujet')} aria-invalid={!!errors.sujet} />
        {errors.sujet && <p className="err">{errors.sujet.message}</p>}
      </div>
      <div className="field">
        <label htmlFor="c-message">Message</label>
        <textarea id="c-message" rows={6} {...register('message')} aria-invalid={!!errors.message} />
        {errors.message && <p className="err">{errors.message.message}</p>}
      </div>
      {submitError && (
        <p className="err" role="alert">
          {submitError}
        </p>
      )}
      <button className="btn block" type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Envoi…' : 'Envoyer le message'}
      </button>
    </form>
  )
}
