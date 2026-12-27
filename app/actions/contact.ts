'use server'

import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)
const contactToEmail = process.env.CONTACT_TO_EMAIL

const LIMITS = { name: 100, email: 254, message: 2000 }

interface ContactPayload {
  name: string
  email: string
  message: string
  website: string
}

export async function submitContact(data: ContactPayload): Promise<{ success: boolean; error?: string }> {
  const { name, email, message, website } = data

  // Honeypot: humans never see or fill this field. Pretend success so
  // bots cannot learn the trap from the response.
  if (website.trim()) {
    return { success: true }
  }

  if (!name.trim() || !email.trim() || !message.trim()) {
    return { success: false, error: 'Add your name, email and a short message.' }
  }

  if (name.length > LIMITS.name || email.length > LIMITS.email || message.length > LIMITS.message) {
    return { success: false, error: 'That message is longer than the form allows. Try a shorter version.' }
  }

  if (!/\S+@\S+\.\S+/.test(email)) {
    return { success: false, error: 'Enter a valid email address so I can reply.' }
  }

  if (!contactToEmail) {
    return { success: false, error: 'The form is not configured yet. Try LinkedIn instead.' }
  }

  const { error } = await resend.emails.send({
    from: 'Portfolio Contact <contact@flynncoutts.com>',
    to: contactToEmail,
    replyTo: email,
    subject: `Portfolio contact from ${name.replace(/[\r\n]+/g, ' ').trim()}`,
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
  })

  if (error) {
    return { success: false, error: 'The form did not send. Try LinkedIn instead.' }
  }

  return { success: true }
}
