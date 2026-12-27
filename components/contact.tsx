'use client'

import { useRef, useState } from 'react'
import { submitContact } from '@/app/actions/contact'

const EMAIL_RE = /\S+@\S+\.\S+/

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '', website: '' })
  const [touched, setTouched] = useState({ name: false, email: false, message: false })
  const [sent, setSent] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)

  const set = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setSubmitError(null)
    setForm(prev => ({ ...prev, [key]: e.target.value }))
  }

  const blur = (key: keyof typeof touched) => () =>
    setTouched(prev => ({ ...prev, [key]: true }))

  const errors = {
    name: touched.name && !form.name.trim() ? 'Add your name' : null,
    email: touched.email && !EMAIL_RE.test(form.email) ? 'Enter a valid email address' : null,
    message: touched.message && !form.message.trim() ? 'Add a short message' : null,
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setTouched({ name: true, email: true, message: true })

    if (!form.name.trim()) {
      nameRef.current?.focus()
      return
    }
    if (!EMAIL_RE.test(form.email)) {
      emailRef.current?.focus()
      return
    }
    if (!form.message.trim()) {
      messageRef.current?.focus()
      return
    }

    setSubmitting(true)
    const result = await submitContact(form)
    setSubmitting(false)

    if (result.success) {
      setSent(true)
    } else {
      setSubmitError(result.error ?? 'The message did not send. Email me directly instead.')
    }
  }

  if (sent) {
    return (
      <div className="contact__form">
        <div className="form__success" role="status">
          <h3>Message sent</h3>
          <p>
            Thanks, {form.name.split(' ')[0] || 'there'}. I&apos;ll get back to you within a day
            or two.
          </p>
        </div>
      </div>
    )
  }

  return (
    <form className="contact__form" onSubmit={handleSubmit} noValidate>
      <div className="hp-field" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={set('website')}
        />
      </div>
      <div className="field">
        <label htmlFor="contact-name">Name</label>
        <input
          ref={nameRef}
          className="input"
          id="contact-name"
          name="name"
          value={form.name}
          onChange={set('name')}
          onBlur={blur('name')}
          autoComplete="name"
          placeholder="Your name"
          maxLength={100}
          required
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? 'contact-name-error' : undefined}
        />
        {errors.name && (
          <span className="field__error" id="contact-name-error">
            {errors.name}
          </span>
        )}
      </div>
      <div className="field">
        <label htmlFor="contact-email">Email</label>
        <input
          ref={emailRef}
          className="input"
          id="contact-email"
          name="email"
          type="email"
          value={form.email}
          onChange={set('email')}
          onBlur={blur('email')}
          autoComplete="email"
          placeholder="you@company.com"
          maxLength={254}
          required
          aria-invalid={errors.email ? 'true' : undefined}
          aria-describedby={errors.email ? 'contact-email-error' : undefined}
        />
        {errors.email && (
          <span className="field__error" id="contact-email-error">
            {errors.email}
          </span>
        )}
      </div>
      <div className="field">
        <label htmlFor="contact-message">Message</label>
        <textarea
          ref={messageRef}
          className="input"
          id="contact-message"
          name="message"
          rows={5}
          value={form.message}
          onChange={set('message')}
          onBlur={blur('message')}
          placeholder="How I can help..."
          maxLength={2000}
          required
          aria-invalid={errors.message ? 'true' : undefined}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
        />
        {errors.message && (
          <span className="field__error" id="contact-message-error">
            {errors.message}
          </span>
        )}
      </div>
      <button className="send" type="submit" disabled={submitting}>
        {submitting ? 'Sending...' : 'Send message'}
      </button>
      {submitError && (
        <p className="form__error" role="alert">
          {submitError}
        </p>
      )}
    </form>
  )
}

export function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div>
        <h2 id="contact-title">
          Let&apos;s talk<span className="dot">.</span>
        </h2>
        <p className="blurb">
          I&apos;m looking for senior product roles in Auckland, particularly in health
          technology, telecommunications, or B2B software. If you&apos;re hiring or know of a
          relevant team, feel free to get in touch.
        </p>
        <div className="links">
          <a href="https://linkedin.com/in/davidflynncoutts" target="_blank" rel="noopener noreferrer">
            linkedin.com/in/davidflynncoutts
          </a>
          <a href="https://github.com/bandicoutts" target="_blank" rel="noopener noreferrer">
            github.com/bandicoutts
          </a>
          <a href="https://flynncoutts.com">flynncoutts.com</a>
        </div>
      </div>
      <ContactForm />
    </section>
  )
}
