import { useState, type ChangeEvent, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { SendIcon } from '../../components/ui/icons'

// En local, Vite redirige /api vers le backend (voir vite.config.ts).
// En ligne, mets l'adresse du backend dans VITE_API_URL.
const API_URL = import.meta.env.VITE_API_URL ?? ''

type Status = 'idle' | 'sending' | 'success' | 'error'
type Fields = 'name' | 'email' | 'message'

const emptyForm = { name: '', email: '', message: '', website: '' }

function ContactForm() {
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState<Status>('idle')
  const [errorText, setErrorText] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<Fields, string>>>({})

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setFieldErrors({ ...fieldErrors, [e.target.name]: undefined })
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    setErrorText('')

    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json().catch(() => ({}))

      if (!res.ok) {
        setFieldErrors(data.fields ?? {})
        setErrorText(data.error ?? 'Le message n’a pas pu être envoyé.')
        setStatus('error')
        return
      }

      setForm(emptyForm)
      setStatus('success')
    } catch {
      setErrorText('Impossible de joindre le serveur. Vérifiez votre connexion et réessayez.')
      setStatus('error')
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-form__row">
        <div className="contact-form__field">
          <label htmlFor="name">Votre nom</label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            autoComplete="name"
            placeholder="Jean Dupont"
            required
            aria-invalid={Boolean(fieldErrors.name)}
          />
          {fieldErrors.name && <p className="contact-form__error">{fieldErrors.name}</p>}
        </div>

        <div className="contact-form__field">
          <label htmlFor="email">Votre e-mail</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            placeholder="jean@exemple.com"
            required
            aria-invalid={Boolean(fieldErrors.email)}
          />
          {fieldErrors.email && <p className="contact-form__error">{fieldErrors.email}</p>}
        </div>
      </div>

      <div className="contact-form__field">
        <label htmlFor="message">Votre message</label>
        <textarea
          id="message"
          name="message"
          rows={6}
          value={form.message}
          onChange={handleChange}
          placeholder="Décrivez votre besoin, vos délais…"
          required
          aria-invalid={Boolean(fieldErrors.message)}
        />
        {fieldErrors.message && <p className="contact-form__error">{fieldErrors.message}</p>}
      </div>

      {/* Champ piège anti-robots, invisible pour les visiteurs */}
      <input
        className="contact-form__trap"
        name="website"
        value={form.website}
        onChange={handleChange}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <motion.button
        type="submit"
        className="btn btn--primary contact-form__submit"
        disabled={status === 'sending'}
        whileTap={{ scale: 0.97 }}
      >
        {status === 'sending' ? 'Envoi en cours…' : 'Envoyer le message'}
        <SendIcon width={18} height={18} />
      </motion.button>

      <AnimatePresence mode="wait">
        {(status === 'success' || (status === 'error' && errorText)) && (
          <motion.p
            key={status}
            role="status"
            className={`contact-form__notice contact-form__notice--${status}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {status === 'success'
              ? 'Merci ! Votre message a bien été envoyé, je vous réponds rapidement.'
              : errorText}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  )
}

export default ContactForm
