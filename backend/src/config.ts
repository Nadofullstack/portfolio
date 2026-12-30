// Charge le fichier .env s'il existe (fonction intégrée à Node)
try {
  process.loadEnvFile()
} catch {
  // Pas de .env : on utilise les variables d'environnement du système
}

const env = process.env

export const config = {
  port: Number(env.PORT ?? 3001),
  corsOrigin: env.CORS_ORIGIN ?? 'http://localhost:5173',
  smtp: {
    host: env.SMTP_HOST ?? '',
    port: Number(env.SMTP_PORT ?? 465),
    user: env.SMTP_USER ?? '',
    pass: env.SMTP_PASS ?? '',
  },
  contactTo: env.CONTACT_TO ?? env.SMTP_USER ?? '',
}

// Sans identifiants SMTP, les messages sont seulement affichés dans le terminal
export const smtpConfigured = Boolean(
  config.smtp.host && config.smtp.user && config.smtp.pass && config.contactTo,
)
