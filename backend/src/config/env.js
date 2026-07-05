import dotenv from 'dotenv'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// Le .env unique du projet vit à la racine du monorepo. On résout ce chemin depuis
// l'emplacement de ce fichier (et non process.cwd()) pour que ça marche quel que soit
// le répertoire depuis lequel le serveur est lancé.
const __dirname = path.dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: path.resolve(__dirname, '../../../.env') })

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT ?? 5000),
  // URL publique de cette API, utilisée pour construire le notify_url envoyé à CinetPay.
  apiBaseUrl: process.env.API_BASE_URL ?? 'http://localhost:5000',
  corsOrigin: process.env.CORS_ORIGIN ?? 'http://localhost:5173',
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '7d',
  databaseUrl: process.env.DATABASE_URL,
  cinetpay: {
    apiKey: process.env.CINETPAY_API_KEY,
    siteId: process.env.CINETPAY_SITE_ID,
    secretKey: process.env.CINETPAY_SECRET_KEY,
  },
  sendgrid: {
    apiKey: process.env.SENDGRID_API_KEY,
    fromEmail: process.env.SENDGRID_FROM_EMAIL ?? 'contact@techinovalearnhub.ci',
  },
}
