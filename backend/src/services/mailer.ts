import nodemailer from 'nodemailer'
import { config, smtpConfigured } from '../config.js'

export interface ContactMessage {
  name: string
  email: string
  message: string
}

const transporter = smtpConfigured
  ? nodemailer.createTransport({
      host: config.smtp.host,
      port: config.smtp.port,
      secure: config.smtp.port === 465,
      auth: { user: config.smtp.user, pass: config.smtp.pass },
    })
  : null

const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

export async function sendContactEmail({ name, email, message }: ContactMessage) {
  if (!transporter) {
    console.log('\n📩 Nouveau message (SMTP non configuré, rien n’a été envoyé) :')
    console.log({ name, email, message })
    return
  }

  await transporter.sendMail({
    from: `"Portfolio" <${config.smtp.user}>`,
    to: config.contactTo,
    // « Répondre » dans ta messagerie répond directement au visiteur
    replyTo: { name, address: email },
    subject: `Portfolio : nouveau message de ${name}`,
    text: `Nom : ${name}\nE-mail : ${email}\n\n${message}`,
    html: `
      <p><strong>Nom :</strong> ${escapeHtml(name)}</p>
      <p><strong>E-mail :</strong> ${escapeHtml(email)}</p>
      <hr />
      <p style="white-space: pre-wrap">${escapeHtml(message)}</p>
    `,
  })
}
