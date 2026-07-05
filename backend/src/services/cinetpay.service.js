import { env } from '../config/env.js'
import { AppError } from '../utils/AppError.js'

const BASE_URL = 'https://api-checkout.cinetpay.com/v2'

/**
 * Initialise une transaction de paiement CinetPay et retourne l'URL de paiement à
 * proposer à l'apprenant.
 * Réf. API CinetPay "Checkout" — POST /v2/payment.
 */
export async function initiateTransaction({
  transactionId,
  amount,
  currency = 'XOF',
  description,
  customerName,
  customerSurname,
  customerEmail,
  notifyUrl,
  returnUrl,
}) {
  const response = await fetch(`${BASE_URL}/payment`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      apikey: env.cinetpay.apiKey,
      site_id: env.cinetpay.siteId,
      transaction_id: transactionId,
      amount,
      currency,
      description,
      notify_url: notifyUrl,
      return_url: returnUrl,
      channels: 'ALL',
      customer_name: customerName,
      customer_surname: customerSurname,
      customer_email: customerEmail,
    }),
  })

  const result = await response.json()

  if (result.code !== '201') {
    throw new AppError(
      `Échec de l'initialisation du paiement CinetPay : ${result.message ?? 'erreur inconnue'}`,
      502,
    )
  }

  return { paymentUrl: result.data.payment_url, paymentToken: result.data.payment_token }
}

/**
 * Revérifie le statut réel d'une transaction directement auprès de CinetPay.
 * C'est le mécanisme de confiance : on ne se fie jamais au corps du webhook seul.
 * Réf. API CinetPay "Vérification du paiement" — POST /v2/payment/check.
 */
export async function checkTransactionStatus(transactionId) {
  const response = await fetch(`${BASE_URL}/payment/check`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      apikey: env.cinetpay.apiKey,
      site_id: env.cinetpay.siteId,
      transaction_id: transactionId,
    }),
  })

  return response.json()
}
