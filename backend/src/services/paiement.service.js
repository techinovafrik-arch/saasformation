import crypto from 'node:crypto'
import { prisma } from '../lib/prisma.js'
import { env } from '../config/env.js'
import { AppError } from '../utils/AppError.js'
import { initiateTransaction, checkTransactionStatus } from './cinetpay.service.js'
import { sendEnrollmentConfirmationEmail } from './email.service.js'

export async function initierPaiement(apprenantId, coursId) {
  const cours = await prisma.cours.findFirst({ where: { id: coursId, statut: 'PUBLIE' } })
  if (!cours) {
    throw new AppError('Cours introuvable', 404)
  }

  const inscriptionExistante = await prisma.inscription.findUnique({
    where: { apprenantId_coursId: { apprenantId, coursId } },
  })
  if (inscriptionExistante && inscriptionExistante.statut === 'ACTIVE') {
    throw new AppError('Vous êtes déjà inscrit à ce cours', 409)
  }

  const apprenant = await prisma.user.findUnique({ where: { id: apprenantId } })

  // Une inscription "en attente" sert d'ancrage au paiement ; elle n'est activée
  // qu'à la confirmation du webhook CinetPay (voir traiterWebhook ci-dessous).
  const inscription = inscriptionExistante
    ? await prisma.inscription.update({
        where: { id: inscriptionExistante.id },
        data: { statut: 'EN_ATTENTE' },
      })
    : await prisma.inscription.create({ data: { apprenantId, coursId, statut: 'EN_ATTENTE' } })

  const transactionId = crypto.randomUUID()

  // Le secret partagé transite dans l'URL de notification : c'est la première ligne
  // de défense du webhook (voir traiterWebhook), en complément de la revérification
  // du statut auprès de CinetPay.
  const notifyUrl = `${env.apiBaseUrl}/api/paiements/webhook?secret=${encodeURIComponent(env.cinetpay.secretKey)}`
  const returnUrl = `${env.corsOrigin}/paiement/retour`

  const { paymentUrl } = await initiateTransaction({
    transactionId,
    amount: cours.prix,
    description: `Inscription au cours : ${cours.titre}`,
    customerName: apprenant.prenom,
    customerSurname: apprenant.nom,
    customerEmail: apprenant.email,
    notifyUrl,
    returnUrl,
  })

  await prisma.paiement.create({
    data: {
      inscriptionId: inscription.id,
      reference: transactionId,
      montant: cours.prix,
      devise: 'XOF',
      provider: 'CINETPAY',
      statut: 'EN_ATTENTE',
    },
  })

  return { paymentUrl, transactionId }
}

export async function traiterWebhook({ query, body }) {
  if (query.secret !== env.cinetpay.secretKey) {
    throw new AppError('Secret de webhook invalide', 401)
  }

  const transactionId = body.cpm_trans_id ?? body.transaction_id
  if (!transactionId) {
    throw new AppError('Webhook invalide : transaction_id manquant', 400)
  }

  const paiement = await prisma.paiement.findUnique({
    where: { reference: transactionId },
    include: { inscription: { include: { cours: true, apprenant: true } } },
  })
  if (!paiement) {
    throw new AppError('Transaction inconnue', 404)
  }

  // Ne jamais faire confiance au corps du webhook pour le statut : on revérifie
  // toujours directement auprès de CinetPay avec nos propres identifiants.
  const statusResult = await checkTransactionStatus(transactionId)
  const estConfirme = statusResult?.data?.status === 'ACCEPTED'

  if (!estConfirme) {
    await prisma.paiement.update({ where: { id: paiement.id }, data: { statut: 'ECHOUE' } })
    return { confirme: false }
  }

  await prisma.$transaction([
    prisma.paiement.update({ where: { id: paiement.id }, data: { statut: 'REUSSI' } }),
    prisma.inscription.update({ where: { id: paiement.inscriptionId }, data: { statut: 'ACTIVE' } }),
  ])

  try {
    await sendEnrollmentConfirmationEmail({
      to: paiement.inscription.apprenant.email,
      prenom: paiement.inscription.apprenant.prenom,
      coursTitre: paiement.inscription.cours.titre,
    })
  } catch (error) {
    // L'échec d'envoi d'email ne doit jamais faire échouer la confirmation du paiement.
    console.error("Échec de l'envoi de l'email de confirmation :", error)
  }

  return { confirme: true }
}
