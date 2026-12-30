import express, { type ErrorRequestHandler } from 'express'
import cors from 'cors'
import { config, smtpConfigured } from './config.js'
import { contactRouter } from './routes/contact.js'

const app = express()

app.set('trust proxy', 1) // nécessaire derrière un hébergeur (Render, Railway…) pour l'anti-spam
app.use(cors({ origin: config.corsOrigin }))
app.use(express.json({ limit: '20kb' }))

// Vérifie que le serveur répond
app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

app.use('/api/contact', contactRouter)

// Route inconnue
app.use((_req, res) => {
  res.status(404).json({ error: 'Route introuvable.' })
})

// Erreur inattendue (ex. envoi d'e-mail impossible)
const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  console.error(err)
  res.status(500).json({ error: 'Une erreur est survenue. Réessayez plus tard.' })
}
app.use(errorHandler)

app.listen(config.port, () => {
  console.log(`✅ API démarrée sur http://localhost:${config.port}`)
  if (!smtpConfigured) {
    console.log('⚠️  SMTP non configuré : les messages s’afficheront ici sans être envoyés (voir .env.example).')
  }
})
