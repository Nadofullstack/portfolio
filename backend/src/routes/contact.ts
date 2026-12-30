import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'
import { sendContactEmail, type ContactMessage } from '../services/mailer.js'

export const contactRouter = Router()

// Anti-spam : 5 messages maximum par visiteur toutes les 15 minutes
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: 'Trop de messages envoyés. Réessayez dans quelques minutes.' },
})

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(body: unknown): { data?: ContactMessage; errors?: Record<string, string> } {
  const { name, email, message } = (body ?? {}) as Record<string, unknown>
  const errors: Record<string, string> = {}

  const clean = (value: unknown) => (typeof value === 'string' ? value.trim() : '')
  const data = { name: clean(name), email: clean(email), message: clean(message) }

  if (data.name.length < 2 || data.name.length > 100) {
    errors.name = 'Indiquez votre nom (2 à 100 caractères).'
  }
  if (!EMAIL_REGEX.test(data.email) || data.email.length > 200) {
    errors.email = 'Indiquez une adresse e-mail valide.'
  }
  if (data.message.length < 10 || data.message.length > 5000) {
    errors.message = 'Votre message doit faire entre 10 et 5000 caractères.'
  }

  return Object.keys(errors).length ? { errors } : { data }
}

contactRouter.post('/', limiter, async (req, res) => {
  // Champ piège invisible : seuls les robots le remplissent
  if (req.body?.website) {
    res.status(200).json({ ok: true })
    return
  }

  const { data, errors } = validate(req.body)
  if (!data) {
    res.status(400).json({ error: 'Certains champs sont invalides.', fields: errors })
    return
  }

  await sendContactEmail(data)
  res.status(200).json({ ok: true })
})
