import sgMail from '@sendgrid/mail'
import { env } from '../config/env.js'

let initialized = false

function ensureInitialized() {
  if (!initialized) {
    sgMail.setApiKey(env.sendgrid.apiKey)
    initialized = true
  }
}

export async function sendEnrollmentConfirmationEmail({ to, prenom, coursTitre }) {
  ensureInitialized()

  await sgMail.send({
    to,
    from: env.sendgrid.fromEmail,
    subject: `Confirmation d'inscription — ${coursTitre}`,
    text: `Bonjour ${prenom},\n\nVotre inscription au cours "${coursTitre}" est confirmée. Bonne formation !\n\nTechInovaLearnHub`,
  })
}
